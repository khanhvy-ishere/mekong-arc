"use client";

import { useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getStoredUiLang, storeUiLang, type UiLang } from "@/lib/i18n";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(`ui-lang-change`, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(`ui-lang-change`, callback);
  };
}

function getSnapshot(): UiLang {
  return getStoredUiLang();
}

// EN | VI global toggle — persists to localStorage and routes the current
// page to its counterpart language:
//  - /insights/[slug]  → the memo's own translation (translationSlug), not home
//  - /insights?lang=…  → the other language of the same list page
//  - everything else   → re-render chrome in the new language
export function HeaderLangToggle() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, () => "vi" as UiLang);
  const pathname = usePathname();
  const router = useRouter();

  function toggle(next: UiLang) {
    if (next === lang) return;
    storeUiLang(next);
    window.dispatchEvent(new Event("ui-lang-change"));

    // Memo detail page: switch to that memo's translation in place.
    const memoMatch = /^\/insights\/([^/]+)$/.exec(pathname);
    if (memoMatch) {
      router.push(`/insights/${memoMatch[1]}?lang=${next}`);
      return;
    }
    // Insights list page: carry ?lang over so static generation stays happy.
    if (pathname === "/insights") {
      router.push(`/insights?lang=${next}`);
      return;
    }
    // Other pages are language-agnostic chrome — the toggle re-renders them.
    router.refresh();
  }

  const btn = (value: UiLang, label: string) => (
    <button
      type="button"
      onClick={() => toggle(value)}
      aria-pressed={lang === value}
      aria-label={
        value === "vi" ? "Chuyển sang tiếng Việt" : "Switch to English"
      }
      className={`rounded px-1.5 py-0.5 text-[0.7rem] font-bold tracking-wide transition ${
        lang === value
          ? "bg-white/15 text-white"
          : "text-slate-400 hover:text-white"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-white/15 bg-white/5 px-1.5 py-1"
      role="group"
      aria-label="Ngôn ngữ / Language"
    >
      {btn("en", "EN")}
      <span className="text-[0.65rem] text-slate-500" aria-hidden>
        |
      </span>
      {btn("vi", "VI")}
    </div>
  );
}