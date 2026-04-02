import BackendURI from '@/utils/BackendURI';
import IsLive from '@/utils/IsLive';
import publicAssets from '@/utils/publicApi';
import { ResolvingMetadata, Metadata } from 'next';
import { headers } from 'next/headers';
import BlogDetails from './BlogDetails';
import { redirect } from 'next/navigation';
import InvalidURLs from '@/utils/InvalidURLs';

interface PageProps { 
    params: {
        slug: string
    }
}

export async function generateMetadata( { params  }: PageProps, searchParams: any,  parent: ResolvingMetadata): Promise<Metadata>{
   let { slug } = await params;
   const { query } = await searchParams
// const { query } = searchParams

  console.log(query)

   if(InvalidURLs.hasOwnProperty(decodeURIComponent(slug))){
    console.log(InvalidURLs[decodeURIComponent(slug)])
      redirect(InvalidURLs[decodeURIComponent(slug)]);
   }

   const ImgURI = "https://chaardham.s3.ap-south-1.amazonaws.com/public/";

  const h = await headers();
  const Url = h.get("x-full-url");

  const host = h.get("x-forwarded-host") || h.get("host");

  const fullUrl = Url?.replace(`${host}`, `${IsLive() ? 'www.annekaaheights.com' : 'uat.annekaaheights.com'}`)//`${protocol}://${host})`;

    // const data = await asyncFetchApi(`/room/check-individual-availability?slug=${slug}`);
    const response = await fetch( `${BackendURI}/annekaaBlog/slug/${slug}`, { next: { revalidate: 3600 } });
    const data = await response.json();

    const pageData = data?.data

  return {
    title: pageData?.metaTitle || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
      description: pageData?.metaDescription || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",

    alternates: {
      canonical: fullUrl,
    },

    robots: {
      index: IsLive(),
      follow: IsLive(),
    },

    openGraph: {
      locale: "en_US",
      type: "website",
      url: fullUrl || "https://www.annekaaheights.com",
      siteName: "Annekaa Heights",

      title: pageData?.metaTitle || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
      description: pageData?.metaDescription || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",

      images: [
        {
          url: pageData?.thumbnail ? ImgURI +pageData?.thumbnail : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",
          width: 1200,
          height: 630,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      site: "@Annekaa_Heights",
      title:pageData?.metaTitle || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
      description: pageData?.metaDescription || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",
      images:[ pageData?.thumbnail ? ImgURI +pageData?.thumbnail : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",],
    },

    keywords: pageData?.keywords || [
      "Annekaa Heights Booking",
    ],

    // category: "ecommerce",

    other: {
      "article:publisher": "https://www.facebook.com/annekaaheights",
      "twitter:domain": "annekaaheights.com",
    },
    
  };
}

export default async function page({params}:PageProps) {
const { slug } = await params;

    const response = await fetch( `${BackendURI}/annekaaBlog/slug/${slug}`, { next: { revalidate: 3600 } });
    const data = await response.json();

    const pageData = data?.data
  
  return (  
    <>
        <script  type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(getBlogSchema( pageData, "https://chaardham.s3.ap-south-1.amazonaws.com/public/", slug)) }}
        />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQSchema(pageData?.faqs?.length > 0 ? pageData?.faqs : [])) }} />

      <BlogDetails slug={slug} />
    </>      
  )
}

const getBlogSchema = (blogData:any, ImgURI:any, slug:any) => {
    const schema =  {
                "@context": "https://schema.org",
                "@type": "Article",
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": `https://www.annekaaheights.com/blog/${slug}`
                },
                "headline": blogData?.metaTitle || blogData?.title || "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
                "description": blogData?.metaDescription || "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",
                "image": blogData?.thumbnail?.length > 0 ? ImgURI + blogData?.thumbnail?.replaceAll(" ", "%20") : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",
                "author": {
                    "@type": "Person",
                    "name": blogData?.author?.name || "Annekaa Heights",
                    "url": "https://www.annekaaheights.com/"
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "Annekaa Heights",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://www.annekaaheights.com/logo/annekaa-heights-logo.png"
                    }
                },
                "datePublished": blogData?.createdAt ? new Date(blogData.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                "dateModified": blogData?.updatedAt ? new Date(blogData.updatedAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
            }

            return schema;
  }

export const FAQSchema = (faq: FAQItem[] = []) => {
  const faqEntities = faq
    .filter(item => item?.question && item?.answer) // remove invalid items
    .map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    }));

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntities,
  };
};


type FAQItem = {
  question: string;
  answer: string;
};
