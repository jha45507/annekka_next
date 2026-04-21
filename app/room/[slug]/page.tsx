import React from 'react'
import RoomDetails from './RoomDetails'
import IsLive from '@/utils/IsLive';
import BackendURI from '@/utils/BackendURI';
import { headers } from 'next/headers';
import { Metadata, ResolvingMetadata } from 'next';
import { asyncFetchApi } from '@/utils/asyncFetchApi';
import { useBookingStore } from '@/context/bookingStore';
import publicAssets from '@/utils/publicApi';
import { HotelSchema } from '@/schemas/HotelSchema';

interface PageProps { 
    params: {
        slug: string
    }
}

export async function generateMetadata( { params  }: PageProps,  parent: ResolvingMetadata): Promise<Metadata> {
   const { slug } = await params;


  const fullUrl =`${process.env.FRONTEND_URI}/room/${slug}`

    // const data = await asyncFetchApi(`/room/check-individual-availability?slug=${slug}`);
    const response = await fetch( `${BackendURI}/room/check-individual-availability?slug=${slug}`, { next: { revalidate: 3600 } });
    const data = await response.json();
    console.log(data?.data)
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
          url:pageData?.images?.[0] ? `${publicAssets}${pageData?.images?.[0]}` : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg",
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
      images:[ pageData?.images?.[0] ? `${publicAssets}${pageData?.images?.[0]}` : "https://www.annekaaheights.com/images/herobanner/book-annekaa-heights-now.jpg"],
    },

    keywords: pageData?.keywords || [
      "Annekaa Heights Booking",
    ],

    // category: "ecommerce",

    other: {
      "article:publisher": "https://www.facebook.com/annekaaheights",
      "twitter:domain": "annekaaheights.com",
      "twitter:url":fullUrl || "https://www.annekaaheights.com",
    },
  };
}

export default async function page({params}:PageProps) {
    const {slug} = await params
  return (
    <>
      {
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(HotelSchema),
          }}
        />
      }
    <RoomDetails slug={slug} />
    </>
  )
}
