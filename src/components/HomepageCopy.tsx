"use client";

import Link from "next/link";
import { t, useUiLang } from "@/lib/i18n";
import { IconBook, IconChart, IconGlobe, IconArrowUpRight } from "@/components/DualToneIcons";

// Language-reactive copy fragments for the homepage (used inside server
// components). Every fragment flips entirely with the EN|VI toggle.

// Hero: eyebrow + headline + subheadline + dual CTAs (all spec copy).
export function Hero() {
  const lang = useUiLang();
  return (
    <>
      <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.22em] text-sky">
        {t("heroEyebrow", lang)}
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
        {t("heroHeadline", lang)}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
        {t("heroSubheadline", lang)}
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        {/* Primary CTA: high contrast filled button */}
        <Link
          href="/directory"
          className="inline-flex items-center gap-1.5 rounded bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
        >
          {t("heroCtaPrimary", lang)}
        </Link>
        {/* Secondary CTA: ghost/outline button */}
        <Link
          href="/insights?category=Post-Mortem"
          className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
        >
          {t("heroCtaSecondary", lang)} <IconArrowUpRight size={14} />
        </Link>
      </div>
    </>
  );
}

export function FeaturedHeading() {
  const lang = useUiLang();
  return (
    <>
      <h2 className="font-display text-2xl font-bold text-midnight sm:text-3xl">
        {t("featuredMemos", lang)}
      </h2>
      <p className="mt-1 text-sm text-slate-500">{t("featuredMemosSub", lang)}</p>
    </>
  );
}

export function AllInsightsLink() {
  const lang = useUiLang();
  return <>{t("allInsightsLink", lang)}</>;
}

export function MemoMeta({
  readingTime,
  lastUpdated,
}: {
  readingTime: string;
  lastUpdated: string;
}) {
  const lang = useUiLang();
  const minutes = readingTime.replace(/\D+/g, "");
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(lastUpdated);
  const viDate = m ? `${m[3]}/${m[2]}/${m[1]}` : lastUpdated;
  return (
    <span className="num">
      {lang === "vi" ? `${minutes} phút đọc · Cập nhật ` : `${minutes} min read · Updated `}
      <time dateTime={lastUpdated}>
        {lang === "vi" ? viDate : lastUpdated}
      </time>
    </span>
  );
}

export function Pillars() {
  const lang = useUiLang();
  const pillars = [
    {
      icon: <IconBook size={26} />,
      title: t("pillarMemosTitle", lang),
      body: t("pillarMemosBody", lang),
    },
    {
      icon: <IconGlobe size={26} />,
      title: t("pillarDirectoryTitle", lang),
      body: t("pillarDirectoryBody", lang),
    },
    {
      icon: <IconChart size={26} />,
      title: t("pillarIntelligenceTitle", lang),
      body: t("pillarIntelligenceBody", lang),
    },
  ];
  return (
    <>
      {pillars.map((pillar) => (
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
    </>
  );
}

export function DirectoryCtaTitle() {
  const lang = useUiLang();
  return <>{t("directoryCtaTitle", lang)}</>;
}

export function DirectoryCtaBody() {
  const lang = useUiLang();
  return <>{t("directoryCtaBody", lang)}</>;
}

export function ExploreDirectory() {
  const lang = useUiLang();
  return <>{t("exploreDirectory", lang)}</>;
}

export function DirectoryPreviewHeading() {
  const lang = useUiLang();
  return (
    <>
      <h2 className="font-display text-xl font-bold text-midnight">
        {t("directoryPreviewTitle", lang)}
      </h2>
    </>
  );
}