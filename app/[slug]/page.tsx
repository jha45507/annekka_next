import BannerPrimary from "@/components/common/BannerPrimary"
import publicAssets from "@/utils/publicApi"
import { redirect } from "next/navigation"
import PageContent from "./PageContent"
import PageFeatures from "./PageFeatures"
import PageGallary from "./PageGallary"
import PageImages from "./PageImages"
import PageTitle from "./PageTitle"
import BannerRounded from "@/components/common/BannerRounded"
import BackendURI from "@/utils/BackendURI"
import { ResolvingMetadata, Metadata } from "next"
import { headers } from "next/headers"
import IsLive from "@/utils/IsLive"

interface PageProps {
  params: {
    slug: string
  }
        slug: string
}

export async function generateMetadata( { params,  }: PageProps,  parent: ResolvingMetadata): Promise<Metadata> {
  // read route params
   const { slug } = await params;

  const h = await headers();
  const fullUrl = h.get("x-full-url");

  // Fetch page / product / blog data
    const req = await fetch(`${BackendURI}/page/slug/${slug}?pageFor=annekaa`, {next: { revalidate: 3600 },})
    const data = await req.json();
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
          url: "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",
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
      images:[ "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg"],
    },

    keywords: pageData?.keywords || [
      "Annekaa Heights",
    ],

    // category: "ecommerce",

    other: {
      "article:publisher": "https://www.facebook.com/annekaaheights",
      "twitter:domain": "annekaaheights.com",
      "twitter:url": fullUrl || "https://www.annekaaheights.com",
    },
  };
}

export default async function page( {params}:PageProps) {


  const backendUrl = BackendURI;
    const {slug} = await params

    const req = await fetch(`${backendUrl}/page/slug/${slug}?pageFor=annekaa`, {next: { revalidate: 3600 },})
    const data = await req.json();
    const pageData = data?.data

    const assetUrl = publicAssets;

    // if (isLoading) {
    //     return <div>Loading...</div>;
    // }

    // If success is false, redirect to home page
    if (data?.success === false) {
        redirect("/");
        return null;
    }
    
    return (
        <div>
            {/* Dynamic page meta title and description */}
           {/* <PageTemplateHelmet pageData={pageData} slug={slug} /> */}

            {pageData?.headerBanner && (
                <BannerPrimary url={assetUrl + pageData?.headerBanner} position={"center"} phoneUrl={pageData?.phoneBanner}/>
            )}

            <div className='wrapper'>
                <PageTitle pageTitle={pageData?.pageTitle} />

                {
                    pageData?.pageImages.length > 0 && (
                        <PageImages images={pageData.pageImages} />
                    )
                }

                <PageContent pageContent={pageData?.pageContent} />

                <PageFeatures featuresData={pageData?.pages} />

                <PageGallary images={pageData?.pageGallary?.images} />
            </div>

            <BannerRounded url={assetUrl + pageData?.footerBanner} />
        </div>
    );
}
