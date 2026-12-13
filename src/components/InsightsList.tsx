"use client";

import { useState } from "react";
import Link from "next/link";
import type { InsightMeta } from "@/lib/insights";
import { CitationButton } from "@/components/CitationButton";
import { InsightsFilter } from "@/components/InsightsFilter";
import { IconArrowUpRight } from "@/components/DualToneIcons";
import { SITE_CONFIG } from "@/config/site";

// Client wrapper: the server page passes the full memo list, this component
// owns the category-pill filter state (works identically in VI and EN).
export function InsightsList({ insights }: { insights: InsightMeta[] }) {
  const [active, setActive] = useState("All");

  const categories = Array.from(new Set(insights.map((i) => i.category))).sort();
  const counts = Object.fromEntries(
    categories.map((cat) => [
      cat,
      insights.filter((i) => i.category === cat).length,
    ]),
  );
  const visible =
    active === "All" ? insights : insights.filter((i) => i.category === active);

  return (
    <>
      <InsightsFilter
        categories={categories}
        active={active}
        counts={counts}
        allLabel="Tất cả / All"
        onChange={setActive}
      />

      <div className="mt-8 space-y-5">
        {visible.length === 0 && (
          <p className="rounded border border-divider bg-offwhite px-4 py-8 text-center text-sm text-slate-500">
            No memos in this category yet.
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
              <span className="text-[0.7rem] font-semibold text-slate-400">
                {insight.readingTime.replace(/\s*(read|đọc)\s*$/i, "")} · Updated{" "}
                <time dateTime={insight.lastUpdated}>{insight.lastUpdated}</time>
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
                Read memo <IconArrowUpRight size={14} />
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