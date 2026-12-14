import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getAllInsights } from "@/lib/insights";
import { getAllFunds } from "@/lib/directory";
import { QuickFundFilter } from "@/components/QuickFundFilter";
import { CitationButton } from "@/components/CitationButton";
import { EditorColophon } from "@/components/EditorColophon";
import { IconArrowUpRight } from "@/components/DualToneIcons";
import {
  Hero,
  FeaturedHeading,
  AllInsightsLink,
  MemoMeta,
  Pillars,
  DirectoryCtaTitle,
  DirectoryCtaBody,
  ExploreDirectory,
  DirectoryPreviewHeading,
} from "@/components/HomepageCopy";

export default function HomePage() {
  const allInsights = getAllInsights();
  const featured = allInsights.filter((i) => i.featured);
  const insights = (featured.length > 0 ? featured : allInsights).slice(0, 3);
  const funds = getAllFunds();

  return (
    <>
      {/* Hero — Clean, focused with clear CTAs */}
      <section className="hero-midnight">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <div className="arc-vector mb-8 h-0.5 w-24 rounded-full" aria-hidden />
          <Hero />
          
          {/* Two clear action buttons */}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/directory"
              className="inline-flex items-center gap-2 rounded bg-[#047857] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#036c4f]"
            >
              Tra cứu 30 Quỹ & Vườn ươm
              <IconArrowUpRight size={16} />
            </Link>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 rounded border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Đọc Chuyên đề Phân tích
              <IconArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Deep Dives — above the fold, right after the hero */}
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
            <Link
              key={insight.slug}
              href={`/insights/${insight.slug}?lang=${insight.language}`}
              className="group relative flex flex-col rounded-lg border border-divider bg-canvas p-5 shadow-sm transition hover:border-royal"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-offwhite px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-royal">
                  {insight.category}
                </span>
                <span className="rounded border border-divider px-1.5 py-0.5 text-[0.65rem] font-bold text-slate-500">
                  VI / EN
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-midnight group-hover:text-royal">
                {insight.title}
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
              {/* Citation button: positioned absolutely, stops propagation */}
              <div className="absolute bottom-4 right-4 z-10">
                <CitationButton
                  title={insight.title}
                  url={`${SITE_CONFIG.url}/insights/${insight.slug}`}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Directory preview — "Who's funding startups in Vietnam?" */}
      <section
        className="mx-auto -mt-2 max-w-6xl px-4 pb-14 sm:px-6"
        aria-label="Directory preview"
      >
        <div className="mb-4">
          <DirectoryPreviewHeading />
        </div>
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
        <h2 className="font-serif text-2xl font-bold text-[#0F172A] sm:text-3xl">
          <DirectoryCtaTitle />
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#4B5563]">
          <DirectoryCtaBody />
        </p>
        <Link
          href="/directory"
          className="mt-6 inline-flex items-center gap-2 rounded bg-[#0F172A] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1e293b]"
        >
          <ExploreDirectory /> <IconArrowUpRight size={15} />
        </Link>
      </section>

      {/* Editor's Colophon — Human attribution before footer */}
      <EditorColophon />

      {/* Newsletter signup — Moved to bottom to avoid first-view clutter */}
      <section className="border-t border-slate-200 bg-[#F3F0E8] py-12">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h3 className="font-serif text-xl font-bold text-[#0F172A]">
            Nhận Bản tin Phân tích Hàng tuần
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Cập nhật dữ liệu thị trường VC Việt Nam & ĐNÁ trực tiếp vào hộp thư của bạn.
          </p>
          <a
            href={SITE_CONFIG.substackUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded bg-[#047857] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#036c4f]"
          >
            Đăng ký miễn phí →
          </a>
        </div>
      </section>
    </>
  );
}