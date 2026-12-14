"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { HeaderLangToggle } from "@/components/HeaderLangToggle";
import { CommandPalette, SearchButton } from "@/components/CommandPalette";
import { NAV_LINKS, INSIGHT_CATEGORY_ITEMS, useUiLang, t } from "@/lib/i18n";

// Single unified nav bar: one horizontal link row at every breakpoint.
// "Chuyên đề" opens a dropdown — hover on desktop, click/tap on mobile.
export function Navbar() {
  const pathname = usePathname();
  const lang = useUiLang();
  const [insightsOpen, setInsightsOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeInsights = () => setInsightsOpen(false);

  return (
    <>
      <CommandPalette />
      
      <header className="hero-midnight sticky top-0 z-50 border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <Logo dark />

          <nav className="flex items-center gap-0.5 sm:gap-1" aria-label="Main">
            {NAV_LINKS.map((link) => {
              if (link.href !== "/insights") {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeInsights}
                    className={`relative rounded px-2 py-2 text-xs font-semibold transition sm:px-3 sm:text-sm ${
                      isActive(link.href)
                        ? "text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {lang === "vi" ? link.vi : link.en}
                    {isActive(link.href) && (
                      <span className="absolute inset-x-2 -bottom-[1px] h-0.5 rounded-full bg-crimson sm:inset-x-3" />
                    )}
                  </Link>
                );
              }
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setInsightsOpen(true)}
                  onMouseLeave={() => setInsightsOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setInsightsOpen((v) => !v)}
                    aria-haspopup="true"
                    aria-expanded={insightsOpen}
                    className={`relative rounded px-2 py-2 text-xs font-semibold transition sm:px-3 sm:text-sm ${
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
                      <span className="absolute inset-x-2 -bottom-[1px] h-0.5 rounded-full bg-crimson sm:inset-x-3" />
                    )}
                  </button>

                  {/* Dropdown panel — white, thin slate border, soft shadow. */}
                  <div
                    className={`absolute right-0 top-full pt-2 transition-all duration-150 sm:right-auto sm:left-0 ${
                      insightsOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="w-[19rem] rounded-lg border border-divider bg-canvas p-2 shadow-xl shadow-midnight/10 sm:w-80">
                      <Link
                        href="/insights"
                        onClick={closeInsights}
                        className="block rounded-md px-3 py-2 text-sm font-bold text-midnight transition hover:bg-offwhite hover:text-royal"
                      >
                        {t("allInsights", lang)}
                      </Link>
                      <div className="my-1 h-px bg-divider" aria-hidden />
                      <ul>
                        {INSIGHT_CATEGORY_ITEMS.map((item) => (
                          <li key={item.category}>
                            <Link
                              href={`/insights?category=${encodeURIComponent(
                                item.category,
                              )}`}
                              onClick={closeInsights}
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
            })}
          </nav>

          {/* Search button + Language toggle */}
          <div className="flex items-center gap-2">
            <SearchButton />
            <HeaderLangToggle />
          </div>
        </div>
      </header>
    </>
  );
}