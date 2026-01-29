import { url } from 'inspector';
import { ResolvingMetadata, Metadata } from 'next'
import { headers } from 'next/headers';
import ContactUsContent from './ContactUsContent';
import OpenGraph from '@/lib/openGraph';
import TwitterMeta from '@/lib/twitterMata';

interface PageProps {
  params: {
    slug: string
  }
        slug: string
}

export async function generateMetadata( { params,  }: PageProps,  parent: ResolvingMetadata): Promise<Metadata> {
  const h = await headers();
  const fullUrl = h.get("x-full-url");

  return {
    title: 'Contact Annekaa Heights | Book Your Spiritual Retreat',
    description: "Get in touch with Annekaa Heights for reservations, inquiries, and booking information. Contact us for your spiritual journey and wellness retreat experience.",
    alternates: {
      canonical: fullUrl,
    },

     openGraph: OpenGraph({
      title: 'Contact Annekaa Heights | Book Your Spiritual Retreat',
      description: "Get in touch with Annekaa Heights for reservations, inquiries, and booking information. Contact us for your spiritual journey and wellness retreat experience.",
      url: fullUrl || "https://www.annekaaheights.com",
    }),

    twitter: TwitterMeta({
      title: 'Contact Annekaa Heights | Book Your Spiritual Retreat',
      description: "Get in touch with Annekaa Heights for reservations, inquiries, and booking information. Contact us for your spiritual journey and wellness retreat experience.",
    }),

    other: {
      "twitter:url": fullUrl || "https://www.annekaaheights.com",
    }
    
  }
}

export default function page() {
  return (
    <ContactUsContent />
  )
}
