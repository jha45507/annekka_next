import { ResolvingMetadata, Metadata } from 'next';
import { headers } from 'next/headers';
import RestaurantPage from './RestaurantPage';

export async function generateMetadata( { params  }: any,  parent: ResolvingMetadata): Promise<Metadata> {

  const h = await headers();
  const fullUrl = h.get("x-full-url");
  return {
    title: 'Restaurant at Annekaa Heights Serving Delicious Cuisine',
    description: "Enjoy healthy, flavorful meals at the restaurant at Annekaa Heights. Our menu is designed to nourish your body and soul with a variety of wholesome options.",
    alternates: {
      canonical: fullUrl,
    },

     openGraph: {
      url: fullUrl || "https://www.annekaaheights.com",
    },

    twitter: {
      card: "summary_large_image",
      title: 'Restaurant at Annekaa Heights Serving Delicious Cuisine',
      description: "Enjoy healthy, flavorful meals at the restaurant at Annekaa Heights. Our menu is designed to nourish your body and soul with a variety of wholesome options.",
    },

  }
}

export default function page() {
  return (
    <RestaurantPage />
  )
}
