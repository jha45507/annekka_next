import IsLive from "@/utils/IsLive";
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const allow = !IsLive() ?{disallow: "/"}:{allow: "/"};
  return {
    rules: [
      {
        userAgent: "*",
        ...allow
        // allow: "/",
        // disallow: "/",
      },
    ],
    // sitemap: process.env.DOMAIN + "/sitemap.xml",
  };
}