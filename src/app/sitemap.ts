import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { getAllInsights, getTranslation } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_CONFIG.url, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE_CONFIG.url}/insights`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/directory`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_CONFIG.url}/privacy-terms`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  const memoPages: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();
  for (const meta of getAllInsights()) {
    const canonical = seen.has(meta.translationSlug);
    if (canonical) continue;
    seen.add(meta.translationSlug);

    memoPages.push({
      url: `${SITE_CONFIG.url}/insights/${meta.slug}`,
      lastModified: meta.lastUpdated || undefined,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          "vi-VN": `${SITE_CONFIG.url}/insights/${meta.slug}`,
          ...(getTranslation(meta)
            ? {
                en: `${SITE_CONFIG.url}/insights/${getTranslation(meta)!.slug}`,
              }
            : {}),
        },
      },
    });
  }

  return [...staticPages, ...memoPages];
}