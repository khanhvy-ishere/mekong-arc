"use client";

import { INSIGHT_TABS, categoryLabel, useUiLang } from "@/lib/i18n";

// Financial-press category bar: thin rules top/bottom, sharp uppercase tabs.
// Values are URL-driven (?category=) so every tab is deep-linkable.
export function EditorialSubNav({
  active,
  onChange,
}: {
  active: string;
  onChange: (category: string) => void;
}) {
  const lang = useUiLang();
  return (
    <nav
      className="sticky top-16 z-40 -mx-4 border-y border-slate-200 bg-canvas/95 backdrop-blur sm:-mx-6"
      aria-label={lang === "vi" ? "Chuyên mục" : "Categories"}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-4 sm:px-6">
        {INSIGHT_TABS.map((tab) => {
          const isActive = active === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => onChange(tab.value)}
              aria-current={isActive ? "page" : undefined}
              className={`relative shrink-0 whitespace-nowrap px-3 py-3 text-xs font-semibold uppercase tracking-wider transition ${
                isActive
                  ? "text-crimson"
                  : "text-slate-500 hover:text-midnight"
              }`}
            >
              {categoryLabel(tab.value, lang)}
              {isActive && (
                <span
                  aria-hidden
                  className="absolute inset-x-3 bottom-0 h-0.5 bg-crimson"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}