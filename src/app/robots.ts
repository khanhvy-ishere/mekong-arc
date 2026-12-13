import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      ...SITE_CONFIG.aiCrawlers.map((bot) => ({
        userAgent: bot,
        allow: "/",
      })),
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}