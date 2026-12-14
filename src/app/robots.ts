import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      ...SITE_CONFIG.aiCrawlers.map((bot) => ({
        userAgent: bot,
        allow: "/",
        disallow: "/api/",
      })),
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}