"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { t, useUiLang } from "@/lib/i18n";
import { IconArrowUpRight } from "@/components/DualToneIcons";

// Full /about page copy in Failory voice — why we exist first, then the
// four verification labels, how the site is built, and how to reach us.
export function AboutBody({ icons }: { icons: React.ReactNode[] }) {
  const lang = useUiLang();
  const layers = [
    {
      tag: "FACT",
      title: t("layerFactTitle", lang),
      body: t("layerFactBody", lang),
    },
    {
      tag: lang === "vi" ? "OBSERVATION" : "OBSERVATION",
      title: t("layerObservationTitle", lang),
      body: t("layerObservationBody", lang),
    },
    {
      tag: "ANALYSIS",
      title: t("layerAnalysisTitle", lang),
      body: t("layerAnalysisBody", lang),
    },
    {
      tag: "HYPOTHESIS",
      title: t("layerHypothesisTitle", lang),
      body: t("layerHypothesisBody", lang),
    },
  ];

  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
        {t("aboutKicker", lang)}
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-midnight sm:text-4xl">
        {t("aboutTitle", lang)}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
        {t("aboutStory", lang)}
      </p>

      <h2 className="mt-12 font-display text-2xl font-bold text-midnight">
        {t("aboutMethodTitle", lang)}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        {t("aboutMethodIntro", lang)}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {layers.map((layer, i) => (
          <div
            key={layer.tag}
            className="rounded-lg border border-divider bg-canvas p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              {icons[i]}
              <span className="rounded bg-midnight px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-sky">
                {lang === "vi" ? "Nhãn " : "Layer "}
                {i + 1} · {layer.tag}
              </span>
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-midnight">
              {layer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {layer.body}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-2xl font-bold text-midnight">
        {t("aboutTechTitle", lang)}
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        {t("aboutTechBody", lang)}{" "}
        <Link
          href="/llms.txt"
          className="font-semibold text-royal hover:underline"
        >
          /llms.txt
        </Link>
        {" · "}
        <Link
          href="/llms-full.txt"
          className="font-semibold text-royal hover:underline"
        >
          /llms-full.txt
        </Link>
      </p>

      <div className="mt-12 rounded-lg border border-divider bg-offwhite p-6">
        <h2 className="font-display text-xl font-bold text-midnight">
          {t("aboutConnectTitle", lang)}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {t("aboutConnectBody", lang)}
          <Link
            href="/directory"
            className="font-semibold text-royal hover:underline"
          >
            {t("aboutConnectLink", lang)}
          </Link>
          {t("aboutConnectBody2", lang)}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold text-royal hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
        {(SITE_CONFIG.substackUrl || SITE_CONFIG.linkedinUrl) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {SITE_CONFIG.substackUrl && (
              <a
                href={SITE_CONFIG.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-crimson px-4 py-2 text-sm font-bold text-white transition hover:bg-[#9d0017]"
              >
                {lang === "vi" ? "Đăng ký Substack" : "Subscribe on Substack"}{" "}
                <IconArrowUpRight size={14} />
              </a>
            )}
            {SITE_CONFIG.linkedinUrl && (
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-divider bg-canvas px-4 py-2 text-sm font-bold text-midnight transition hover:border-royal"
              >
                LinkedIn <IconArrowUpRight size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </>
  );
}