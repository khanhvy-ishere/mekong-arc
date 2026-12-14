"use client";

import { Suspense, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { InsightMeta } from "@/lib/insights";
import { CitationButton } from "@/components/CitationButton";
import { ForwardableBriefButton } from "@/components/ForwardableBriefButton";
import { IconArrowUpRight } from "@/components/DualToneIcons";
import { SITE_CONFIG } from "@/config/site";
import {
  INSIGHT_TABS,
  categoryLabel,
  formatMeta,
  readingMinutes,
  t,
  useUiLang,
} from "@/lib/i18n";
import { EditorialSubNav } from "@/components/insights/EditorialSubNav";
import { CuratedSourcesPanel } from "@/components/insights/CuratedSourcesPanel";

// Page masthead above the sub-nav — fully language-reactive.
function PortalHeader() {
  const lang = useUiLang();
  return (
    <div className="pb-6 pt-10 sm:pt-12">
      <p className="editorial-kicker">
        {t("portalKicker", lang)}
      </p>
      <h1 className="mt-2 font-serif text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
        {t("portalTitle", lang)}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
        {t("portalIntro", lang)}
      </p>
    </div>
  );
}

// "Curated Sources" is a pseudo-tab: it renders the source hub instead of
// memo lists. Everything else maps 1:1 to the category frontmatter.
const SOURCES_TAB = "Curated Sources";

const CORE_RESEARCH = new Set(["Investment Thesis", "Market Map"]);

// URL-driven filter state (?category=), deep-linkable from the header
// dropdown. Wrapped in Suspense by the server page (Next.js App Router
// requirement for useSearchParams in static builds).
export function InsightsPortal({ insights }: { insights: InsightMeta[] }) {
  // fallback renders the masthead + sub-nav immediately so the tab bar is
  // visible even while ?category= search params stream in.
  return (
    <Suspense fallback={<PortalShell insights={insights} />}>
      <InsightsPortalInner insights={insights} />
    </Suspense>
  );
}

// Static shell (masthead + sub-nav) — used as the Suspense fallback so the
// nav bar paints during SSR/static generation, before search params resolve.
function PortalShell({ insights }: { insights: InsightMeta[] }) {
  return (
    <>
      <PortalHeader />
      <EditorialSubNav active="All" onChange={() => {}} />
      <AllView insights={insights} />
    </>
  );
}

function InsightsPortalInner({ insights }: { insights: InsightMeta[] }) {
  const lang = useUiLang();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const knownTabs = INSIGHT_TABS.map((tab) => tab.value);
  const active =
    categoryParam && knownTabs.includes(categoryParam) ? categoryParam : "All";

  const setActive = useCallback(
    (next: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (next === "All") params.delete("category");
      else params.set("category", next);
      const qs = params.toString();
      window.history.replaceState(null, "", qs ? `/insights?${qs}` : "/insights");
    },
    [searchParams],
  );

  return (
    <>
      <PortalHeader />
      <EditorialSubNav active={active} onChange={setActive} />

      {active === SOURCES_TAB ? (
        <div className="mt-10">
          <CuratedSourcesPanel lang={lang} />
        </div>
      ) : active === "All" ? (
        <AllView insights={insights} />
      ) : (
        <CategoryView insights={insights} active={active} />
      )}
    </>
  );
}

// ── "All" tab — 8/4 asymmetric grid: lead story + latest wire ───────────
function AllView({ insights }: { insights: InsightMeta[] }) {
  const lang = useUiLang();
  const sorted = [...insights].sort((a, b) =>
    a.lastUpdated < b.lastUpdated ? 1 : -1,
  );
  const lead =
    sorted.find((i) => i.featured) ??
    sorted.find((i) => CORE_RESEARCH.has(i.category)) ??
    sorted[0];
  const wire = sorted.filter((i) => i.slug !== lead?.slug).slice(0, 4);
  const remaining = sorted.filter((i) => {
    if (i.slug === lead?.slug) return false;
    if (wire.some((w) => w.slug === i.slug)) return false;
    return true;
  });

  if (!lead) {
    return (
      <p className="mt-10 rounded border border-divider bg-offwhite px-4 py-8 text-center text-sm text-slate-500">
        {t("noMemosCategory", lang)}
      </p>
    );
  }

  return (
    <div className="editorial-bg">
      {/* Layer B — Above the Fold: Asymmetric 12-column grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 border-b border-slate-300 pb-10 lg:grid-cols-12">
        {/* Left Column — Lead Feature Story (8 cols) */}
        <div className="lg:col-span-8 lg:border-r lg:border-slate-200 lg:pr-8">
          <LeadStory insight={lead} />
        </div>
        
        {/* Right Column — Latest Dispatches (4 cols) */}
        <aside
          className="lg:col-span-4"
          aria-label={t("wireTitle", lang)}
        >
          <h2 className="border-t-2 border-slate-900 pt-3 text-xs font-bold uppercase tracking-widest text-slate-900">
            {t("wireTitle", lang)}
          </h2>
          <div className="mt-4 divide-y divide-slate-200">
            {wire.map((insight) => (
              <WireRow key={insight.slug} insight={insight} />
            ))}
          </div>
        </aside>
      </div>

      {/* Layer C — Main Feed + Sticky Rail */}
      <div className="grid grid-cols-1 gap-10 pt-10 lg:grid-cols-12">
        {/* Left Column — Editorial Rows (8 cols) */}
        <div className="lg:col-span-8">
          <div className="divide-y divide-slate-200">
            {remaining.map((insight) => (
              <EditorialRow key={insight.slug} insight={insight} />
            ))}
          </div>
        </div>

        {/* Right Column — Sticky Sidebar (4 cols) */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-8">
            {/* Block 1: Most Read */}
            <MostReadBlock insights={sorted.slice(0, 4)} />
            
            {/* Block 2: Editorial Newsletter Box */}
            <NewsletterBox />
          </div>
        </aside>
      </div>

      {/* Compact source-hub summary box closes the page */}
      <div className="mt-14">
        <CuratedSourcesPanel lang={lang} compact />
      </div>
    </div>
  );
}

// Big serif lead-story treatment with editorial data strip.
function LeadStory({ insight }: { insight: InsightMeta }) {
  const lang = useUiLang();
  return (
    <article>
      <p className="editorial-kicker">
        {categoryLabel(insight.category, lang)}
      </p>
      <h2 className="editorial-headline mt-3 text-3xl sm:text-4xl">
        <Link href={`/insights/${insight.slug}`}>
          {insight.title}
        </Link>
      </h2>
      <p className="editorial-standfirst mt-4 max-w-2xl">
        {insight.summary}
      </p>
      
      {/* Editorial Data Strip — 3 key metrics in cream box */}
      {insight.metrics.length > 0 && (
        <div className="editorial-data-strip mt-6 grid max-w-2xl grid-cols-3 gap-4">
          {insight.metrics.slice(0, 3).map((metric) => (
            <div key={metric.label}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {metric.label}
              </dt>
              <dd className="num mt-1 text-lg font-bold text-royal">
                {metric.value}
              </dd>
            </div>
          ))}
        </div>
      )}

      {/* Author line + actions */}
      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
        <span className="text-sm font-medium text-slate-600">
          {lang === "vi" ? "Phân tích bởi Khánh Vy" : "By Khánh Vy"} · {readingMinutes(insight.readingTime, lang)}
        </span>
        <ForwardableBriefButton
          title={insight.title}
          summary={insight.summary}
          url={`${SITE_CONFIG.url}/insights/${insight.slug}`}
        />
        <CitationButton
          title={insight.title}
          url={`${SITE_CONFIG.url}/insights/${insight.slug}`}
        />
        <Link
          href={`/insights/${insight.slug}`}
          className="ml-auto inline-flex items-center gap-1 text-sm font-bold text-royal hover:underline"
        >
          {t("readMemo", lang)} <IconArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}

// KrASIA-style wire row: category tag + date + 2-line title + read time.
function WireRow({ insight }: { insight: InsightMeta }) {
  const lang = useUiLang();
  return (
    <article className="py-3.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          {categoryLabel(insight.category, lang)}
        </span>
        <time
          dateTime={insight.lastUpdated}
          className="num shrink-0 text-xs font-semibold text-slate-400"
        >
          {insight.lastUpdated}
        </time>
      </div>
      <h3 className="mt-1 font-serif text-base font-bold leading-snug text-slate-900">
        <Link
          href={`/insights/${insight.slug}`}
          className="line-clamp-2 hover:text-slate-700"
        >
          {insight.title}
        </Link>
      </h3>
      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">
        {insight.summary}
      </p>
      <p className="num mt-1 text-xs font-semibold text-slate-400">
        {readingMinutes(insight.readingTime, lang)}
      </p>
    </article>
  );
}

// Editorial row for main feed — horizontal layout with metric card on right.
function EditorialRow({ insight }: { insight: InsightMeta }) {
  const lang = useUiLang();
  return (
    <article className="py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        {/* Left — Content */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              {categoryLabel(insight.category, lang)}
            </span>
            <span className="num text-xs font-semibold text-slate-400">
              {formatMeta(insight.readingTime, insight.lastUpdated, lang)}
            </span>
          </div>
          <h2 className="editorial-headline mt-2 text-2xl font-bold leading-snug sm:text-3xl">
            <Link href={`/insights/${insight.slug}`}>
              {insight.title}
            </Link>
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            {insight.summary}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <Link
              href={`/insights/${insight.slug}`}
              className="inline-flex items-center gap-1 text-sm font-bold text-royal hover:underline"
            >
              {t("readMemo", lang)} <IconArrowUpRight size={14} />
            </Link>
            <CitationButton
              title={insight.title}
              url={`${SITE_CONFIG.url}/insights/${insight.slug}`}
            />
          </div>
        </div>

        {/* Right — Metric Card (desktop only) */}
        {insight.metrics.length > 0 && (
          <div className="hidden sm:block sm:w-48 sm:shrink-0">
            <div className="editorial-data-strip p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {insight.metrics[0].label}
              </dt>
              <dd className="num mt-1 text-xl font-bold text-royal">
                {insight.metrics[0].value}
              </dd>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

// Most Read block — numbered list with large serif numbers.
function MostReadBlock({ insights }: { insights: InsightMeta[] }) {
  const lang = useUiLang();
  return (
    <section aria-label={lang === "vi" ? "Đọc nhiều nhất" : "Most Read"}>
      <h3 className="border-t-2 border-slate-900 pt-3 text-xs font-bold uppercase tracking-widest text-slate-900">
        {lang === "vi" ? "Đọc nhiều nhất" : "Most Read"}
      </h3>
      <div className="mt-4 space-y-4">
        {insights.map((insight, i) => (
          <article key={insight.slug} className="flex gap-3">
            <span className="editorial-number shrink-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex-1">
              <h4 className="font-serif text-base font-semibold leading-snug text-slate-900">
                <Link
                  href={`/insights/${insight.slug}`}
                  className="hover:text-slate-700"
                >
                  {insight.title}
                </Link>
              </h4>
              <p className="num mt-1 text-xs font-semibold text-slate-400">
                {readingMinutes(insight.readingTime, lang)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// Editorial newsletter subscription box.
function NewsletterBox() {
  const lang = useUiLang();
  return (
    <section className="editorial-newsletter-box">
      <h3 className="font-serif text-xl font-bold text-white">
        {lang === "vi"
          ? "Nhận Bản tin Phân tích Hàng tuần"
          : "Subscribe to Weekly Brief"}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        {lang === "vi"
          ? "Cập nhật dữ liệu thị trường VC Việt Nam & ĐNÁ trực tiếp vào hộp thư của bạn."
          : "Vietnam & SEA venture capital market intelligence delivered to your inbox."}
      </p>
      <a
        href={SITE_CONFIG.substackUrl || "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block rounded bg-crimson px-4 py-2 text-sm font-bold text-white transition hover:bg-[#9d0017]"
      >
        {lang === "vi" ? "Đăng ký miễn phí →" : "Subscribe Free →"}
      </a>
    </section>
  );
}

// ── Category tab — editorial list for one vertical ──────────────────────
function CategoryView({
  insights,
  active,
}: {
  insights: InsightMeta[];
  active: string;
}) {
  const lang = useUiLang();
  const visible = [...insights]
    .filter((i) => i.category === active)
    .sort((a, b) => (a.lastUpdated < b.lastUpdated ? 1 : -1));

  if (visible.length === 0) {
    return (
      <p className="mt-10 rounded border border-divider bg-offwhite px-4 py-8 text-center text-sm text-slate-500">
        {t("noMemosCategory", lang)}
      </p>
    );
  }

  return (
    <div className="editorial-bg mt-8">
      <div className="divide-y divide-slate-200 border-t border-slate-200">
        {visible.map((insight, i) => (
          <article key={insight.slug} className="flex gap-6 py-6 first:pt-8">
            <span
              aria-hidden
              className="editorial-number hidden w-12 shrink-0 sm:block"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                  {categoryLabel(insight.category, lang)}
                </span>
                <span className="num text-xs font-semibold text-slate-400">
                  {formatMeta(insight.readingTime, insight.lastUpdated, lang)}
                </span>
              </div>
              <h2 className="editorial-headline mt-2 text-xl font-bold leading-snug sm:text-2xl">
                <Link href={`/insights/${insight.slug}`}>
                  {insight.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                {insight.summary}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <Link
                  href={`/insights/${insight.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-royal hover:underline"
                >
                  {t("readMemo", lang)} <IconArrowUpRight size={14} />
                </Link>
                <CitationButton
                  title={insight.title}
                  url={`${SITE_CONFIG.url}/insights/${insight.slug}`}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}