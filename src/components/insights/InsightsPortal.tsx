"use client";

import { Suspense, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { InsightMeta } from "@/lib/insights";
import { CitationButton } from "@/components/CitationButton";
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
    <div className="pb-5 pt-10 sm:pt-12">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
        {t("portalKicker", lang)}
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-midnight sm:text-4xl">
        {t("portalTitle", lang)}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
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
  const wire = sorted.filter((i) => i.slug !== lead?.slug).slice(0, 5);

  // Tiered blocks under the fold, grouped by vertical.
  const thesisMap = insights.filter((i) => CORE_RESEARCH.has(i.category));
  const weekly = insights.filter((i) => i.category === "Weekly Signal");
  const postMortem = insights.filter((i) => i.category === "Post-Mortem");

  if (!lead) {
    return (
      <p className="mt-10 rounded border border-divider bg-offwhite px-4 py-8 text-center text-sm text-slate-500">
        {t("noMemosCategory", lang)}
      </p>
    );
  }

  return (
    <>
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <LeadStory insight={lead} />
        </div>
        <aside
          className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-6"
          aria-label={t("wireTitle", lang)}
        >
          <h2 className="border-b-2 border-midnight pb-2 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-midnight">
            {t("wireTitle", lang)}
          </h2>
          <div className="divide-y divide-slate-200">
            {wire.map((insight) => (
              <WireRow key={insight.slug} insight={insight} />
            ))}
          </div>
        </aside>
      </div>

      {thesisMap.length > 0 && (
        <TierBlock
          title={t("sectionThesis", lang)}
          category="Investment Thesis"
          insights={thesisMap}
        />
      )}
      {weekly.length > 0 && (
        <TierBlock
          title={t("sectionWeekly", lang)}
          category="Weekly Signal"
          insights={weekly}
        />
      )}
      {postMortem.length > 0 && (
        <TierBlock
          title={t("sectionPostMortem", lang)}
          category="Post-Mortem"
          insights={postMortem}
        />
      )}

      {/* Compact source-hub summary box closes the page */}
      <div className="mt-14">
        <CuratedSourcesPanel lang={lang} compact />
      </div>
    </>
  );
}

// Big serif lead-story treatment (VIR front-page style).
function LeadStory({ insight }: { insight: InsightMeta }) {
  const lang = useUiLang();
  return (
    <article>
      <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-crimson">
        {t("leadStoryLabel", lang)} · {categoryLabel(insight.category, lang)}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-midnight sm:text-4xl">
        <Link href={`/insights/${insight.slug}`} className="hover:text-royal">
          {insight.title}
        </Link>
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
        {insight.summary}
      </p>
      {insight.bluf.length > 0 && (
        <ul className="mt-4 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
          {insight.bluf.slice(0, 3).map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {insight.metrics.length > 0 && (
        <dl className="mt-6 grid max-w-xl grid-cols-3 divide-x divide-slate-200 border-y border-slate-200">
          {insight.metrics.slice(0, 3).map((metric) => (
            <div key={metric.label} className="px-4 py-3 first:pl-0">
              <dt className="text-[0.6rem] font-bold uppercase tracking-wider text-slate-500">
                {metric.label}
              </dt>
              <dd className="num mt-1 text-lg font-bold text-royal">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-3">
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
        <span className="num ml-auto text-[0.7rem] font-semibold text-slate-400">
          {formatMeta(insight.readingTime, insight.lastUpdated, lang)}
        </span>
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
        <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.15em] text-crimson">
          {categoryLabel(insight.category, lang)}
        </span>
        <time
          dateTime={insight.lastUpdated}
          className="num shrink-0 text-[0.65rem] font-semibold text-slate-400"
        >
          {insight.lastUpdated}
        </time>
      </div>
      <h3 className="mt-1 font-display text-sm font-bold leading-snug text-midnight">
        <Link
          href={`/insights/${insight.slug}`}
          className="line-clamp-2 hover:text-royal"
        >
          {insight.title}
        </Link>
      </h3>
      <p className="num mt-1 text-[0.65rem] font-semibold text-slate-400">
        {readingMinutes(insight.readingTime, lang)}
      </p>
    </article>
  );
}

// Tiered block under the fold: bold-underline heading + "View all →" +
// compact rows for that vertical.
function TierBlock({
  title,
  category,
  insights,
}: {
  title: string;
  category: string;
  insights: InsightMeta[];
}) {
  const lang = useUiLang();
  const sorted = [...insights].sort((a, b) =>
    a.lastUpdated < b.lastUpdated ? 1 : -1,
  );
  return (
    <section className="mt-14" aria-label={title}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="inline-block border-b-2 border-midnight pb-1.5 font-display text-xl font-bold text-midnight">
          {title}
        </h2>
        <Link
          href={`/insights?category=${encodeURIComponent(category)}`}
          className="shrink-0 text-xs font-bold text-royal hover:underline"
        >
          {t("viewAll", lang)}
        </Link>
      </div>
      <div className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
        {sorted.map((insight) => (
          <WireRow key={insight.slug} insight={insight} />
        ))}
      </div>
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
    <div className="mt-10 divide-y divide-slate-200 border-t border-slate-200">
      {visible.map((insight, i) => (
        <article key={insight.slug} className="flex gap-6 py-6 first:pt-8">
          <span
            aria-hidden
            className="num hidden w-10 shrink-0 font-display text-3xl font-bold text-slate-200 sm:block"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.15em] text-crimson">
                {categoryLabel(insight.category, lang)}
              </span>
              <span className="num text-[0.7rem] font-semibold text-slate-400">
                {formatMeta(insight.readingTime, insight.lastUpdated, lang)}
              </span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold leading-snug text-midnight sm:text-2xl">
              <Link href={`/insights/${insight.slug}`} className="hover:text-royal">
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
  );
}