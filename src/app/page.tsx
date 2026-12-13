import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getAllInsights } from "@/lib/insights";
import { getAllFunds } from "@/lib/directory";
import { SubstackForm } from "@/components/SubstackForm";
import { QuickFundFilter } from "@/components/QuickFundFilter";
import { CitationButton } from "@/components/CitationButton";
import { IconArrowUpRight, IconBook, IconChart, IconGlobe } from "@/components/DualToneIcons";

export default function HomePage() {
  const allInsights = getAllInsights();
  const featured = allInsights.filter((i) => i.featured);
  const insights = (featured.length > 0 ? featured : allInsights).slice(0, 3);
  const funds = getAllFunds();

  return (
    <>
      {/* Route 1 — Compact Midnight Navy Hero (30% dark) */}
      <section className="hero-midnight">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pt-16">
          <div className="arc-vector mb-8 h-0.5 w-24 rounded-full" aria-hidden />
          <h1 className="max-w-3xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            Điểm giao thoa giữa nhà sáng lập và{" "}
            <span className="italic text-sky">vốn đầu tư mạo hiểm.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Where founders and venture capital converge. Proof-of-work
            investment memos, verified market intelligence, and a zero-friction
            VC directory for Vietnam &amp; SEA — bilingual, citation-ready.
          </p>
          <div className="mt-8">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-sky">
              Get new memos in your inbox
            </p>
            <SubstackForm dark />
          </div>
        </div>
      </section>

      {/* Instant Quick-Filter Widget — 1-click fund filtering */}
      <section
        className="mx-auto -mt-6 max-w-6xl px-4 sm:px-6"
        aria-label="Quick fund filter"
      >
        <QuickFundFilter funds={funds} compact />
      </section>

      {/* Featured Memos Grid */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-midnight sm:text-3xl">
              Featured Memos
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Proof-of-work research · VI / EN · 1-click citation
            </p>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-1 text-sm font-bold text-royal hover:underline"
          >
            All insights <IconArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {insights.map((insight) => (
            <article
              key={insight.slug}
              className="group flex flex-col rounded-lg border border-divider bg-canvas p-5 shadow-sm transition hover:border-royal"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-offwhite px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-royal">
                  {insight.category}
                </span>
                <span className="rounded border border-divider px-1.5 py-0.5 text-[0.65rem] font-bold text-slate-500">
                  VI / EN
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-midnight">
                <Link
                  href={`/insights/${insight.slug}?lang=${insight.language}`}
                  className="group-hover:text-royal"
                >
                  {insight.title}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {insight.summary}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-divider pt-3 text-[0.7rem] font-semibold text-slate-500">
                <span>
                  {insight.readingTime.replace(/\s*(read|đọc)\s*$/i, "")}
                </span>
                <time dateTime={insight.lastUpdated}>
                  Updated {insight.lastUpdated}
                </time>
              </div>
              <div className="mt-3">
                <CitationButton
                  title={insight.title}
                  url={`${SITE_CONFIG.url}/insights/${insight.slug}`}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Positioning strip — three pillars */}
      <section className="border-y border-divider bg-offwhite">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
          {[
            {
              icon: <IconBook size={26} />,
              title: "Proof-of-Work Memos",
              body: "Investment-grade research memos with BLUF executive summaries — thesis, metrics, and red-team bear cases.",
            },
            {
              icon: <IconGlobe size={26} />,
              title: "Verified VC Directory",
              body: "30 Vietnam & SEA ecosystem organizations — 20 VC funds, 8 incubators & accelerators, 2 ecosystem support — with ticket sizes, stages, sectors and portfolio, verified 2026-12-13.",
            },
            {
              icon: <IconChart size={26} />,
              title: "AI-Citable by Design",
              body: "Semantic tables, JSON-LD, and /llms.txt endpoints so LLMs cite accurate data from day one.",
            },
          ].map((pillar) => (
            <div key={pillar.title}>
              {pillar.icon}
              <h3 className="mt-3 text-sm font-extrabold uppercase tracking-wide text-midnight">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Directory CTA */}
      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <h2 className="font-display text-2xl font-bold text-midnight sm:text-3xl">
          Find the right fund in one click.
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
          Filter by stage, sector and HQ. Expand any fund for its full thesis,
          notable portfolio and a direct deck-submission link.
        </p>
        <Link
          href="/directory"
          className="mt-6 inline-flex items-center gap-2 rounded bg-midnight px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-glow"
        >
          Explore VC Directory <IconArrowUpRight size={15} />
        </Link>
      </section>
    </>
  );
}