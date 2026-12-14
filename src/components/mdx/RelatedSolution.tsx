"use client";

import Link from "next/link";
import { useUiLang } from "@/lib/i18n";

interface RelatedSolutionProps {
  title: string;
  summary: string;
  linkLabel: string;
  href: string;
}

// Bridges a problem/news memo to a concrete solution resource (directory,
// market map, fund profile). Navy left border + light slate fill matches
// the Mekong Arc palette; generous padding keeps it thumb-friendly on mobile.
export function RelatedSolution({
  title,
  summary,
  linkLabel,
  href,
}: RelatedSolutionProps) {
  const lang = useUiLang();
  const isExternal = /^https?:\/\//.test(href);
  return (
    <aside className="not-prose my-8 rounded-r-lg border-l-4 border-midnight bg-offwhite px-5 py-4 sm:px-6 sm:py-5">
      <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-crimson">
        {lang === "vi" ? "Bước Tiếp theo" : "Related Solution"}
      </p>
      <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-midnight">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{summary}</p>
      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center rounded border border-midnight bg-canvas px-4 py-2 text-sm font-bold text-midnight transition hover:border-royal hover:text-royal"
        >
          {linkLabel}
        </a>
      ) : (
        <Link
          href={href}
          className="mt-3 inline-flex min-h-11 items-center rounded border border-midnight bg-canvas px-4 py-2 text-sm font-bold text-midnight transition hover:border-royal hover:text-royal"
        >
          {linkLabel}
        </Link>
      )}
    </aside>
  );
}