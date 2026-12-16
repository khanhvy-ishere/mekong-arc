import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { SITE_CONFIG } from "@/config/site";
import {
  getAllInsights,
  getHeadings,
  getInsight,
  getInsightFaqs,
  getTranslation,
} from "@/lib/insights";
import { CitationButton } from "@/components/CitationButton";
import { ShareArticleBar } from "@/components/ShareArticleBar";
import { MemoMeta } from "@/components/MemoMeta";
import { FaqBlock, faqJsonLd } from "@/components/FaqBlock";
import { StickyToc } from "@/components/StickyToc";
import { IconArrowUpRight } from "@/components/DualToneIcons";
import { MdxTable } from "@/components/MdxTable";
import { RelatedSolution } from "@/components/mdx/RelatedSolution";
import { NewsWireItem } from "@/components/mdx/NewsWireItem";
import { headingComponents, mdxComponents } from "@/mdx-components";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}

export async function generateStaticParams() {
  return getAllInsights().map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await searchParams;
  const language = lang === "en" ? "en" : "vi";
  const insight = getInsight(slug, language) ?? getInsight(slug, language === "vi" ? "en" : "vi");
  if (!insight) return {};
  return {
    title: insight.title,
    description: insight.summary,
    alternates: { canonical: `/insights/${insight.slug}` },
    openGraph: {
      type: "article",
      title: insight.title,
      description: insight.summary,
      publishedTime: insight.date,
      modifiedTime: insight.lastUpdated,
    },
  };
}

function articleJsonLd(
  insight: NonNullable<ReturnType<typeof getInsight>>,
  canonicalUrl: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "AnalysisNewsArticle",
    headline: insight.title,
    description: insight.summary,
    // datePublished = original publication date from frontmatter.
    // Required for published articles — no fallback to lastUpdated.
    datePublished: insight.date ?? "",
    dateModified: insight.lastUpdated,
    inLanguage: insight.language === "vi" ? "vi-VN" : "en",
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    about: insight.tags.map((tag) => ({
      "@type": "Thing",
      name: tag,
    })),
  };
}

export default async function InsightPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { lang } = await searchParams;

  const language = lang === "en" ? "en" : "vi";
  const insight =
    getInsight(slug, language) ??
    getInsight(slug, language === "vi" ? "en" : "vi");
  if (!insight) notFound();

  const translation = getTranslation(insight);
  const canonicalUrl = `${SITE_CONFIG.url}/insights/${insight.slug}`;
  const jsonLd = articleJsonLd(insight, canonicalUrl);
  const faqs = getInsightFaqs(insight.translationSlug, insight.language);
  const headings = getHeadings(insight.body);
  // Spread the centrally-registered MDX components (includes VerificationBox,
  // AnalystTake, headingComponents, etc.) and keep table/RelatedSolution/NewsWireItem
  // for backward compatibility with inline declarations in content files.
  const pageMdxComponents = {
    ...mdxComponents,
    ...headingComponents,
    table: MdxTable,
    RelatedSolution,
    NewsWireItem,
  };

  return (
    <div className="mx-auto flex max-w-5xl gap-10 px-4 py-12 sm:px-6">
      {/* Sticky TOC — lg+ only, auto-extracted from ## / ### headings */}
      <StickyToc headings={headings} />

      <article className="min-w-0 max-w-3xl flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqs ? [jsonLd, faqJsonLd(faqs)] : jsonLd,
          ),
        }}
      />

      {/* Header */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-offwhite px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-royal">
          {insight.category}
        </span>
        <span className="rounded border border-divider px-1.5 py-0.5 text-[0.65rem] font-bold text-slate-500">
          {insight.language.toUpperCase()}
        </span>
        {translation && (
          <Link
            href={`/insights/${translation.slug}?lang=${translation.language}`}
            className="ml-auto inline-flex items-center gap-1 rounded border border-divider px-2.5 py-1 text-xs font-bold text-royal transition hover:border-royal"
          >
            Đọc bằng {translation.language === "vi" ? "tiếng Việt" : "English"}{" "}
            <IconArrowUpRight size={12} />
          </Link>
        )}
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl">
        {insight.title}
      </h1>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-500">
        <MemoMeta
          readingTime={insight.readingTime}
          lastUpdated={insight.lastUpdated}
        />
        <span aria-hidden>·</span>
        {insight.language === "vi" ? (
          <Link href="/about" className="text-royal hover:underline">
            Phân tích bởi {SITE_CONFIG.authorName} · Nghiên cứu Mekong Arc
          </Link>
        ) : (
          <Link href="/about" className="text-royal hover:underline">
            By {SITE_CONFIG.authorName} · Mekong Arc Research
          </Link>
        )}
      </div>

      {/* Citation + Share — separated from author meta for clean wrapping */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <CitationButton title={insight.title} url={canonicalUrl} />
        <ShareArticleBar title={insight.title} url={canonicalUrl} />
      </div>

      {/* BLUF Executive Summary Box (mandatory) */}
      <aside className="bluf-callout mt-8 rounded-r-lg p-5" aria-label="BLUF executive summary">
        <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-crimson">
          {insight.language === "vi" ? "Tóm tắt Cốt lõi (BLUF)" : "BLUF — Bottom Line Up Front"}
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm font-medium leading-relaxed text-midnight">
          {insight.bluf.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        {insight.metrics.length > 0 && (
          <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-divider pt-4 sm:grid-cols-3">
            {insight.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-500">
                  {metric.label}
                </dt>
                <dd className="num mt-0.5 text-lg font-extrabold text-royal">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </aside>

      {/* MDX body — prose typography; pageMdxComponents wraps tables with a
          "Copy Table (Markdown)" button */}
      <div className="prose prose-slate mt-10 max-w-none prose-headings:font-display prose-a:text-royal">
        <MDXRemote
          source={insight.body}
          components={pageMdxComponents}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
        />
      </div>

      {/* FAQ — AI citation booster (accordion + FAQPage JSON-LD above) */}
      {faqs && <FaqBlock items={faqs} />}

      {/* Footer citation + attribution */}
      <div className="mt-12 rounded-lg border border-divider bg-offwhite p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          {insight.language === "vi" ? "Trích dẫn nguồn" : "Attribution"}
        </p>
        <p className="mt-2 text-sm text-midnight">
          {insight.language === "vi" 
            ? `Nguồn: Mekong Arc, ${new Date(insight.lastUpdated).toLocaleDateString("vi-VN", { month: "long", year: "numeric" })}`
            : `Source: Mekong Arc, ${new Date(insight.lastUpdated).toLocaleDateString("en-US", { month: "long", year: "numeric" })}`} — {insight.title}{" "}
          {canonicalUrl}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CitationButton title={insight.title} url={canonicalUrl} />
        </div>
      </div>
      </article>
    </div>
  );
}