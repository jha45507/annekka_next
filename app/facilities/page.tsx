
import { headers } from 'next/headers';
import { Metadata, ResolvingMetadata } from 'next';
import Facilities from './Facilities';
import OpenGraph from '@/lib/openGraph';
import TwitterMeta from '@/lib/twitterMata';


export async function generateMetadata( { params  }: any,  parent: ResolvingMetadata): Promise<Metadata> {

  const h = await headers();
  const fullUrl = h.get("x-full-url");
  return {
    title: 'Facilities at Annekaa Heights for Spiritual Retreats',
    description: "Explore the exceptional facilities at Annekaa Heights, including yoga halls and meditation rooms, to support your wellness and spiritual retreat.",
    alternates: {
      canonical: fullUrl,
    },

     openGraph: OpenGraph({
      title: 'Facilities at Annekaa Heights for Spiritual Retreats',
      description: "Explore the exceptional facilities at Annekaa Heights, including yoga halls and meditation rooms, to support your wellness and spiritual retreat.",
      url: fullUrl || "https://www.annekaaheights.com",
    }),

    twitter: TwitterMeta({
      title: 'Facilities at Annekaa Heights for Spiritual Retreats',
      description: "Explore the exceptional facilities at Annekaa Heights, including yoga halls and meditation rooms, to support your wellness and spiritual retreat.",
    }),

    other: {
      "twitter:url": fullUrl || "https://www.annekaaheights.com",
    }

  }
}

export default function page() {
  return (
    <>
        <Facilities />
    </>
  )
}
