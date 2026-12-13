"use client";

import { Suspense, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { InsightMeta } from "@/lib/insights";
import { CitationButton } from "@/components/CitationButton";
import { InsightsFilter } from "@/components/InsightsFilter";
import { IconArrowUpRight } from "@/components/DualToneIcons";
import { SITE_CONFIG } from "@/config/site";
import { formatMeta, t, useUiLang } from "@/lib/i18n";

// Category color coding for the compact feed labels.
const CATEGORY_COLOR: Record<string, string> = {
  "Investment Thesis": "text-royal",
  "Market Map": "text-royal",
  "Weekly Signal": "text-sky",
  "Post-Mortem": "text-crimson",
};

// Core research verticals get the large 2-column treatment on "All".
const CORE_RESEARCH = new Set(["Investment Thesis", "Market Map"]);

// URL-driven filter state: ?category=<name> selects a pill (deep-linkable
// from the header dropdown); changing a pill writes back to the URL so the
// view stays shareable. Wrapped in Suspense by the server page (Next.js App
// Router requirement for useSearchParams in static builds).
export function InsightsList({ insights }: { insights: InsightMeta[] }) {
  return (
    <Suspense fallback={null}>
      <InsightsListInner insights={insights} />
    </Suspense>
  );
}

function InsightsListInner({ insights }: { insights: InsightMeta[] }) {
  const lang = useUiLang();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const categories = Array.from(new Set(insights.map((i) => i.category))).sort();
  const active =
    categoryParam && categories.includes(categoryParam)
      ? categoryParam
      : "All";
  const setActive = useCallback(
    (next: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (next === "All") params.delete("category");
      else params.set("category", next);
      const qs = params.toString();
      window.history.replaceState(
        null,
        "",
        qs ? `/insights?${qs}` : "/insights",
      );
    },
    [searchParams],
  );

  const counts = Object.fromEntries(
    categories.map((cat) => [
      cat,
      insights.filter((i) => i.category === cat).length,
    ]),
  );

  if (active === "All") {
    const core = insights.filter((i) => CORE_RESEARCH.has(i.category));
    const feed = insights.filter((i) => !CORE_RESEARCH.has(i.category));
    return (
      <>
        <InsightsFilter
          categories={categories}
          active={active}
          counts={counts}
          allLabel={t("allLabel", lang)}
          onChange={setActive}
        />
        {core.length > 0 && (
          <section className="mt-10" aria-label="Core research">
            <h2 className="flex items-center gap-3 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-slate-500">
              {t("coreResearch", lang)}
              <span className="h-px flex-1 bg-divider" aria-hidden />
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {core.map((insight) => (
                <CoreResearchCard key={insight.slug} insight={insight} />
              ))}
            </div>
          </section>
        )}
        {feed.length > 0 && (
          <section className="mt-12" aria-label="Latest signals and post-mortems">
            <h2 className="flex items-center gap-3 text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-slate-500">
              {t("latestSignals", lang)}
              <span className="h-px flex-1 bg-divider" aria-hidden />
            </h2>
            <div className="mt-5">
              {feed.map((insight) => (
                <FeedRow key={insight.slug} insight={insight} />
              ))}
            </div>
          </section>
        )}
      </>
    );
  }

  const visible = insights.filter((i) => i.category === active);
  return (
    <>
      <InsightsFilter
        categories={categories}
        active={active}
        counts={counts}
        allLabel={t("allLabel", lang)}
        onChange={setActive}
      />
      <div className="mt-8 space-y-5">
        {visible.length === 0 && (
          <p className="rounded border border-divider bg-offwhite px-4 py-8 text-center text-sm text-slate-500">
            {t("noMemosCategory", lang)}
          </p>
        )}
        {visible.map((insight) => (
          <article
            key={insight.slug}
            className="rounded-lg border border-divider bg-canvas p-6 shadow-sm transition hover:border-royal"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-offwhite px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-royal">
                {insight.category}
              </span>
              <span className="rounded border border-divider px-1.5 py-0.5 text-[0.65rem] font-bold text-slate-500">
                VI / EN
              </span>
              <span className="num text-[0.7rem] font-semibold text-slate-400">
                {formatMeta(insight.readingTime, insight.lastUpdated, lang)}
              </span>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-midnight">
              <Link
                href={`/insights/${insight.slug}`}
                className="hover:text-royal"
              >
                {insight.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {insight.summary}
            </p>
            {insight.bluf.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                {insight.bluf.slice(0, 2).map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            <div className="mt-4 flex items-center gap-3">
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
          </article>
        ))}
      </div>
    </>
  );
}

// Large editorial card: title + summary + BLUF + keyMetrics box.
function CoreResearchCard({ insight }: { insight: InsightMeta }) {
  const lang = useUiLang();
  return (
    <article className="flex flex-col rounded-lg border border-divider bg-canvas p-6 shadow-sm transition hover:border-royal">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-offwhite px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-royal">
          {insight.category}
        </span>
        <span className="rounded border border-divider px-1.5 py-0.5 text-[0.65rem] font-bold text-slate-500">
          VI / EN
        </span>
        <span className="num text-[0.7rem] font-semibold text-slate-400">
          {formatMeta(insight.readingTime, insight.lastUpdated, lang)}
        </span>
      </div>
      <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-midnight">
        <Link href={`/insights/${insight.slug}`} className="hover:text-royal">
          {insight.title}
        </Link>
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
        {insight.summary}
      </p>
      {insight.bluf.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          {insight.bluf.slice(0, 2).map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {insight.metrics.length > 0 && (
        <dl className="mt-5 grid grid-cols-3 gap-3 rounded-md border border-divider bg-offwhite p-4">
          {insight.metrics.slice(0, 3).map((metric) => (
            <div key={metric.label}>
              <dt className="text-[0.6rem] font-bold uppercase tracking-wider text-slate-500">
                {metric.label}
              </dt>
              <dd className="num mt-1 text-base font-bold text-royal">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-auto flex items-center gap-3 pt-5">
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
    </article>
  );
}

// Compact timeline row: date + color-coded category + title + 1-line summary.
function FeedRow({ insight }: { insight: InsightMeta }) {
  const lang = useUiLang();
  const color = CATEGORY_COLOR[insight.category] ?? "text-slate-500";
  return (
    <article className="group border-b border-divider py-4 first:border-t">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
        <time
          dateTime={insight.lastUpdated}
          className="num shrink-0 text-xs font-semibold text-slate-400 sm:w-24"
        >
          {insight.lastUpdated}
        </time>
        <span
          className={`shrink-0 text-[0.65rem] font-extrabold uppercase tracking-[0.15em] sm:w-32 ${color}`}
        >
          {insight.category}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-base font-bold leading-snug text-midnight">
            <Link
              href={`/insights/${insight.slug}`}
              className="hover:text-royal"
            >
              {insight.title}
            </Link>
          </h3>
          <p className="mt-1 truncate text-sm text-slate-600">
            {insight.summary}
          </p>
        </div>
        <span className="num shrink-0 text-[0.65rem] font-semibold text-slate-400 sm:ml-auto">
          {insight.readingTime.replace(/\s*(read|đọc|phút đọc|min read)\s*$/i, "").trim()}
          {lang === "vi" ? " phút đọc" : " min read"}
        </span>
      </div>
    </article>
  );
}