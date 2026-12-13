"use client";

import { t, useUiLang } from "@/lib/i18n";
import { IconBook, IconChart, IconGlobe } from "@/components/DualToneIcons";

// Language-reactive copy fragments for the homepage (server component).
// The hero H1 stays VI-first as the brand statement; every supporting label
// flips entirely with the EN|VI toggle.

export function HeroLangText() {
  const lang = useUiLang();
  return (
    <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
      {t("heroSubheadline", lang)}
    </p>
  );
}

export function Kicker() {
  const lang = useUiLang();
  return (
    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-sky">
      {t("getMemos", lang)}
    </p>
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