import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getAllInsights } from "@/lib/insights";
import { CitationButton } from "@/components/CitationButton";
import { IconArrowUpRight } from "@/components/DualToneIcons";

export const metadata: Metadata = {
  title: "Insights & Memos",
  description:
    "Proof-of-work investment memos and market intelligence for Vietnam & SEA venture capital — bilingual VI/EN, BLUF executive summaries, 1-click citation.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const insights = getAllInsights();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
        Research · VI / EN
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-midnight sm:text-4xl">
        Insights &amp; Memos
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
        Every memo opens with a BLUF executive summary — 3-bullet thesis and
        key metrics — so you extract the core insight in 15 seconds. All data
        renders as semantic tables and is 1-click citable.
      </p>

      <div className="mt-10 space-y-5">
        {insights.length === 0 && (
          <p className="rounded border border-divider bg-offwhite px-4 py-8 text-center text-sm text-slate-500">
            No memos published yet. Check back soon.
          </p>
        )}
        {insights.map((insight) => (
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
    </div>
  );
}