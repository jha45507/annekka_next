import { MetadataRoute } from "next";
import routes from "../lib/staticRoutes.json";
import BackendURI from "@/utils/BackendURI";
import { headers } from "next/headers";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {


  const h = await headers();
  const host =  h.get('host');
  const protocol = h.get('x-forwarded-proto');

  const baseUrl = `${protocol}://${host}`;

  type RouteItem = {
  slug: string;
  updatedAt: string;
};

  // Static routes as fallback
 const staticRoutes: MetadataRoute.Sitemap = routes.map((route: RouteItem) => ({
    url: `${baseUrl}${route.slug === "/" ? "" : route.slug}`,
    lastModified:route.updatedAt,
    changeFrequency: "weekly",
    priority: route.slug === "/" ? 1.00 : 0.80,
  }));
   

  try {
    const [blogRes] = await Promise.all([
      fetch(BackendURI + "/annekaaBlog/website", { next: { revalidate: 3600 } }),
    ]);

    if (!blogRes.ok) {
      console.error("One of the API calls failed");
      return staticRoutes;
    }

    const blogsData = await blogRes.json();
    
    // Validate that blogs is an array
    const { blogs , count}: {blogs:any[], count:number} = Array.isArray(blogsData) ? blogsData : blogsData.data || [];

    // Validate that pages is an array
    
    
    if (blogs.length === 0 ) {
      console.warn("No blogs or pages found for sitemap");
      return staticRoutes;
    }


    const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: blog?.updatedAt,
      changeFrequency: "weekly",
      priority: 0.80,
    }));


    return [...staticRoutes, ...blogRoutes];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return staticRoutes;
  }
}

