"use client";

import { SITE_CONFIG } from "@/config/site";
import { useState } from "react";
import { t, useUiLang } from "@/lib/i18n";

// Hero newsletter block: spec headline + email capture. Button label flips
// with the EN|VI toggle. Falls back to a mailto CTA until Substack exists.
export function HeroNewsletter() {
  const lang = useUiLang();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // Zero-cost MVP: open Substack subscribe page with prefilled email.
    window.open(
      `${SITE_CONFIG.substackUrl}?email=${encodeURIComponent(email)}`,
      "_blank",
      "noopener",
    );
    setDone(true);
  }

  return (
    <div>
      <p className="max-w-xl text-sm font-bold leading-snug text-white sm:text-base">
        {t("newsletterTitle", lang)}
      </p>
      {SITE_CONFIG.substackUrl ? (
        <form
          onSubmit={handleSubmit}
          className="mt-3 flex w-full max-w-md items-center gap-2"
          aria-label={t("newsletterTitle", lang)}
        >
          <label htmlFor="hero-email" className="sr-only">
            Email address
          </label>
          <input
            id="hero-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@startup.vc"
            className="h-10 flex-1 rounded border border-white/20 bg-white/5 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky"
          />
          <button
            type="submit"
            className="h-10 shrink-0 rounded bg-crimson px-4 text-sm font-bold text-white transition hover:bg-[#9d0017]"
          >
            {done ? t("opening", lang) : t("subscribeButton", lang)}
          </button>
        </form>
      ) : (
        <a
          href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
            lang === "vi" ? "Đăng ký nhận bản tin Mekong Arc" : "Subscribe to Mekong Arc",
          )}`}
          className="mt-3 inline-flex h-10 items-center rounded bg-crimson px-4 text-sm font-bold text-white transition hover:bg-[#9d0017]"
        >
          {t("subscribeButton", lang)} · {SITE_CONFIG.email}
        </a>
      )}
    </div>
  );
}