import React from 'react'
import BlogList from './BlogList'
import OpenGraph from '@/lib/openGraph';
import TwitterMeta from '@/lib/twitterMata';
import { ResolvingMetadata, Metadata } from 'next';
import { headers } from 'next/headers';

export async function generateMetadata( parent: ResolvingMetadata): Promise<Metadata> {

    const h = await headers();
    const fullUrl = h.get("x-full-url");

    const parentMeta = await parent
    return{
        title: "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
     description: "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",
 
     alternates: {
       canonical: fullUrl || "https://www.annekaaheights.com",
     },

     openGraph: OpenGraph({
      title: "Annekaa Heights, A Blissful Retreat for Spiritual Escapes",
      description: "Find peace and relaxation at Annekaa Heights, where spiritual growth and wellness meet luxurious accommodations and personalized services.",
      url: fullUrl ,
     }),

     other: {
      "twitter:url": fullUrl || "https://www.annekaaheights.com", 
      }
    }
}

export default function page() {
  return (
    <BlogList/>
  )
}
