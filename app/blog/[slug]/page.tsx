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

export async function generateMetadata( { params  }: PageProps,  parent: ResolvingMetadata): Promise<Metadata> {
   let { slug } = await params;

   if(InvalidURLs.hasOwnProperty(decodeURIComponent(slug))){
    console.log(InvalidURLs[decodeURIComponent(slug)])
      redirect(InvalidURLs[decodeURIComponent(slug)]);
   }

   const ImgURI = "https://chaardham.s3.ap-south-1.amazonaws.com/public/";

  const h = await headers();
  const Url = h.get("x-full-url");

  const host = h.get('host');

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
  
  return (        
      <BlogDetails slug={slug} />
  )
}
