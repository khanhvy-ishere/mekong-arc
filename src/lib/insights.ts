import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

export type InsightLanguage = "vi" | "en";

export interface InsightMeta {
  slug: string;
  language: InsightLanguage;
  translationSlug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  readingTime: string;
  lastUpdated: string;
  bluf: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
}

export interface Insight extends InsightMeta {
  body: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "insights");

function readMetaFile(
  slug: string,
  language: InsightLanguage,
): InsightMeta | null {
  const filePath = path.join(CONTENT_DIR, language, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data } = matter(raw);
  return {
    slug,
    language,
    translationSlug: data.translationSlug ?? slug,
    title: data.title ?? slug,
    summary: data.description ?? data.summary ?? "",
    category: data.category ?? "Research",
    tags: data.tags ?? [],
    readingTime: data.readingTime ?? "—",
    lastUpdated: data.lastUpdated ?? "",
    bluf: data.tldr ?? data.bluf ?? [],
    metrics: data.keyMetrics ?? data.metrics ?? [],
    featured: data.featured ?? false,
  };
}

export const getAllInsights = cache((): InsightMeta[] => {
  const viDir = path.join(CONTENT_DIR, "vi");
  if (!fs.existsSync(viDir)) return [];
  return fs
    .readdirSync(viDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readMetaFile(f.replace(/\.mdx$/, ""), "vi"))
    .filter((m): m is InsightMeta => m !== null)
    .sort((a, b) => (a.lastUpdated < b.lastUpdated ? 1 : -1));
});

export const getInsight = cache(
  (slug: string, language: InsightLanguage): Insight | null => {
    const filePath = path.join(CONTENT_DIR, language, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    const meta = readMetaFile(slug, language);
    if (!meta) return null;
    return {
      ...meta,
      title: data.title ?? meta.title,
      body: content,
    };
  },
);

export function getTranslation(
  insight: InsightMeta,
): InsightMeta | null {
  if (insight.language === "vi") {
    return readMetaFile(insight.slug, "en");
  }
  return readMetaFile(insight.translationSlug, "vi");
}