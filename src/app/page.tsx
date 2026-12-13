import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getAllInsights } from "@/lib/insights";
import { getAllFunds } from "@/lib/directory";
import { SubstackForm } from "@/components/SubstackForm";
import { QuickFundFilter } from "@/components/QuickFundFilter";
import { CitationButton } from "@/components/CitationButton";
import { IconArrowUpRight } from "@/components/DualToneIcons";
import {
  HeroLangText,
  Kicker,
  FeaturedHeading,
  AllInsightsLink,
  MemoMeta,
  Pillars,
  DirectoryCtaTitle,
  DirectoryCtaBody,
  ExploreDirectory,
} from "@/components/HomepageCopy";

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
          <HeroLangText />
          <div className="mt-8">
            <Kicker />
            <SubstackForm dark />
          </div>
        </div>
      </section>

      {/* Featured Memos Grid — above the fold, right after the hero */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <FeaturedHeading />
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-1 text-sm font-bold text-royal hover:underline"
          >
            <AllInsightsLink /> <IconArrowUpRight size={15} />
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
                <MemoMeta
                  readingTime={insight.readingTime}
                  lastUpdated={insight.lastUpdated}
                />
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

      {/* Compact directory preview — CTA to the full /directory filters */}
      <section
        className="mx-auto -mt-2 max-w-6xl px-4 pb-14 sm:px-6"
        aria-label="Directory preview"
      >
        <QuickFundFilter funds={funds} compact />
      </section>

      {/* Positioning strip — three pillars */}
      <section className="border-y border-divider bg-offwhite">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
          <Pillars />
        </div>
      </section>

      {/* Directory CTA */}
      <section className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
        <h2 className="font-display text-2xl font-bold text-midnight sm:text-3xl">
          <DirectoryCtaTitle />
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
          <DirectoryCtaBody />
        </p>
        <Link
          href="/directory"
          className="mt-6 inline-flex items-center gap-2 rounded bg-midnight px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-glow"
        >
          <ExploreDirectory /> <IconArrowUpRight size={15} />
        </Link>
      </section>
    </>
  );
}