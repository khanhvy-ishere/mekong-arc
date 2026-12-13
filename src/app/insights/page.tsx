import type { Metadata } from "next";
import { getAllInsights } from "@/lib/insights";
import { InsightsList } from "@/components/InsightsList";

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

      <InsightsList insights={insights} />
    </div>
  );
}