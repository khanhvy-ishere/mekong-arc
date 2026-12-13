"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, useState } from "react";
import { Logo } from "@/components/Logo";
import { HeaderLangToggle } from "@/components/HeaderLangToggle";
import {
  getStoredUiLang,
  NAV_LINKS,
  INSIGHT_CATEGORY_ITEMS,
  type UiLang,
} from "@/lib/i18n";

function useUiLang(): UiLang {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("storage", cb);
      window.addEventListener("ui-lang-change", cb);
      return () => {
        window.removeEventListener("storage", cb);
        window.removeEventListener("ui-lang-change", cb);
      };
    },
    getStoredUiLang,
    () => "vi",
  );
}

export function Navbar() {
  const pathname = usePathname();
  const lang = useUiLang();
  const [insightsOpen, setInsightsOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="hero-midnight sticky top-0 z-50 border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo dark />

        {/* Desktop nav with Insights hover dropdown */}
        <nav
          className="hidden items-center gap-1 sm:flex"
          aria-label="Main"
        >
          {NAV_LINKS.map((link) => {
            if (link.href === "/insights") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setInsightsOpen(true)}
                  onMouseLeave={() => setInsightsOpen(false)}
                >
                  <Link
                    href="/insights"
                    aria-haspopup="true"
                    aria-expanded={insightsOpen}
                    className={`relative rounded px-3 py-2 text-sm font-semibold transition ${
                      isActive(link.href)
                        ? "text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {lang === "vi" ? link.vi : link.en}
                    <span
                      aria-hidden
                      className={`ml-1 inline-block text-[0.6rem] transition-transform ${
                        insightsOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                    {isActive(link.href) && (
                      <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-crimson" />
                    )}
                  </Link>

                  {/* Dropdown panel — white, thin slate border, soft shadow.
                      A transparent bridge (pt) keeps hover alive while moving
                      the cursor from the trigger to the panel. */}
                  <div
                    className={`absolute left-0 top-full pt-2 transition-all duration-150 ${
                      insightsOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="w-80 rounded-lg border border-divider bg-canvas p-2 shadow-xl shadow-midnight/10">
                      <Link
                        href="/insights"
                        onClick={() => setInsightsOpen(false)}
                        className="block rounded-md px-3 py-2 text-sm font-bold text-midnight transition hover:bg-offwhite hover:text-royal"
                      >
                        {lang === "vi"
                          ? "Tất cả Chuyên đề →"
                          : "All Insights →"}
                      </Link>
                      <div className="my-1 h-px bg-divider" aria-hidden />
                      <ul>
                        {INSIGHT_CATEGORY_ITEMS.map((item) => (
                          <li key={item.category}>
                            <Link
                              href={`/insights?category=${encodeURIComponent(
                                item.category,
                              )}`}
                              onClick={() => setInsightsOpen(false)}
                              className="group block rounded-md px-3 py-2 transition hover:bg-offwhite"
                            >
                              <span className="flex items-baseline justify-between gap-2">
                                <span className="text-sm font-bold text-midnight group-hover:text-royal">
                                  {lang === "vi" ? item.vi : item.en}
                                </span>
                                <span className="shrink-0 text-[0.6rem] font-semibold uppercase tracking-wider text-slate-400">
                                  {lang === "vi" ? item.en : item.vi}
                                </span>
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                                {lang === "vi" ? item.descVi : item.descEn}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded px-3 py-2 text-sm font-semibold transition ${
                  isActive(link.href)
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {lang === "vi" ? link.vi : link.en}
                {isActive(link.href) && (
                  <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-crimson" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* Mobile compact nav */}
          <nav className="flex items-center gap-3 sm:hidden" aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              const label =
                lang === "vi"
                  ? link.vi
                  : link.href === "/directory"
                    ? "VC"
                    : link.en;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-semibold ${
                    isActive(link.href)
                      ? "text-white underline decoration-crimson decoration-2 underline-offset-4"
                      : "text-slate-400"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <HeaderLangToggle />
        </div>
      </div>

      {/* Mobile Insights accordion */}
      <div className="border-t border-white/10 sm:hidden">
        <MobileInsightsMenu
          open={insightsOpen}
          onToggle={() => setInsightsOpen((v) => !v)}
          lang={lang}
        />
      </div>
    </header>
  );
}

function MobileInsightsMenu({
  open,
  onToggle,
  lang,
}: {
  open: boolean;
  onToggle: () => void;
  lang: UiLang;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-semibold text-slate-300"
      >
        {lang === "vi" ? "Chuyên đề & Chuyên mục" : "Insights & Categories"}
        <span
          aria-hidden
          className={`text-[0.6rem] transition-transform ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>
      {open && (
        <div className="border-t border-white/10 bg-midnight px-4 pb-3">
          <Link
            href="/insights"
            onClick={onToggle}
            className="block py-2 text-xs font-bold text-white"
          >
            {lang === "vi" ? "Tất cả Chuyên đề →" : "All Insights →"}
          </Link>
          {INSIGHT_CATEGORY_ITEMS.map((item) => (
            <Link
              key={item.category}
              href={`/insights?category=${encodeURIComponent(item.category)}`}
              onClick={onToggle}
              className="block border-t border-white/5 py-2"
            >
              <span className="text-xs font-semibold text-slate-200">
                {lang === "vi" ? item.vi : item.en}
              </span>
              <span className="mt-0.5 block text-[0.65rem] leading-snug text-slate-500">
                {lang === "vi" ? item.descVi : item.descEn}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}