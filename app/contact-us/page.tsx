import { url } from 'inspector';
import { ResolvingMetadata, Metadata } from 'next'
import { headers } from 'next/headers';
import ContactUsContent from './ContactUsContent';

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
    title: 'Contact Us at Annekaa Heights for Inquiries and Bookings',
    description: "Get in touch with us at Annekaa Heights for inquiries, bookings, or more information.Our team is happy to assist you with any questions you may have.",
    alternates: {
      canonical: fullUrl,
    },

     openGraph: {
      url: fullUrl || "https://www.annekaaheights.com",
    },
    
  }
}

export default function page() {
  return (
    <ContactUsContent />
  )
}
