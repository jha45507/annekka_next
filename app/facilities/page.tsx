
import { headers } from 'next/headers';
import { Metadata, ResolvingMetadata } from 'next';
import Facilities from './Facilities';


export async function generateMetadata( { params  }: any,  parent: ResolvingMetadata): Promise<Metadata> {

  const h = await headers();
  const fullUrl = h.get("x-full-url");
  return {
    title: 'Facilities at Annekaa Heights for Spiritual Retreats',
    description: "Explore the exceptional facilities at Annekaa Heights, including yoga halls and meditation rooms, to support your wellness and spiritual retreat.",
    alternates: {
      canonical: fullUrl,
    },

     openGraph: {
      url: fullUrl || "https://www.annekaaheights.com",
    },

    twitter: {
      card: "summary_large_image",
      title: 'Facilities at Annekaa Heights for Spiritual Retreats',
      description: "Explore the exceptional facilities at Annekaa Heights, including yoga halls and meditation rooms, to support your wellness and spiritual retreat.",
    },

  }
}

export default function page() {
  return (
    <>
        <Facilities />
    </>
  )
}
