import { ResolvingMetadata, Metadata } from 'next';
import { headers } from 'next/headers';
import RestaurantPage from './RestaurantPage';
import TwitterMeta from '@/lib/twitterMata';
import OpenGraph from '@/lib/openGraph';

export async function generateMetadata( { params  }: any,  parent: ResolvingMetadata): Promise<Metadata> {

  const h = await headers();
  const fullUrl = h.get("x-full-url");
  return {
    title: 'Restaurant at Annekaa Heights Serving Delicious Cuisine',
    description: "Enjoy healthy, flavorful meals at the restaurant at Annekaa Heights. Our menu is designed to nourish your body and soul with a variety of wholesome options.",
    alternates: {
      canonical: fullUrl,
    },

     openGraph: OpenGraph({
      title: 'Restaurant at Annekaa Heights Serving Delicious Cuisine',
      description: "Enjoy healthy, flavorful meals at the restaurant at Annekaa Heights. Our menu is designed to nourish your body and soul with a variety of wholesome options.",
      url: fullUrl || "https://www.annekaaheights.com",
    }),

    twitter: TwitterMeta({
      title: 'Restaurant at Annekaa Heights Serving Delicious Cuisine',
      description: "Enjoy healthy, flavorful meals at the restaurant at Annekaa Heights. Our menu is designed to nourish your body and soul with a variety of wholesome options.",
    }),

    other : {
      "twitter:url": fullUrl || "https://www.annekaaheights.com",
    }
  }
}

export default function page() {
  return (
    <RestaurantPage />
  )
}
