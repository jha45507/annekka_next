import React from 'react'
import UserBooking from './UserBooking'
import BackendURI from '@/utils/BackendURI';
import { ResolvingMetadata, Metadata } from 'next';
import { headers } from 'next/headers';

 {/* <Helmet>
    <title>Book Your Stay at Annekaa Heights</title>
    <meta name="description" content="Plan your visit to Annekaa Heights today. Book your stay & enjoy a spiritual retreat with comfortable rooms, serene surroundings, and focused amenities." />
    <link rel="canonical" href={window.location.href} />
    <meta property="og:url" content={window.location.href} />
    <meta name="twitter:url" content={window.location.href} />
</Helmet> */}



export async function generateMetadata(  parent: ResolvingMetadata): Promise<Metadata> {

  const h = await headers();
  const fullUrl = h.get("x-full-url");

  return {
    title: 'Book Your Stay at Annekaa Heights',
    description: "Plan your visit to Annekaa Heights today. Book your stay & enjoy a spiritual retreat with comfortable rooms, serene surroundings, and focused amenities.",
    alternates: {
      canonical: fullUrl,
    },

     openGraph: {
      url: fullUrl || "https://www.annekaaheights.com",
    },
    other: {
      "twitter:url": fullUrl || "https://www.annekaaheights.com",
    }
  }
}

export default function page() {
  return (
    <UserBooking />
  )
}
