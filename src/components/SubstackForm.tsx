"use client";

import { SITE_CONFIG } from "@/config/site";
import { useState } from "react";

export function SubstackForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // Zero-cost MVP: redirect to Substack subscribe page with prefilled email.
    window.open(
      `${SITE_CONFIG.substackUrl}?email=${encodeURIComponent(email)}`,
      "_blank",
      "noopener",
    );
    setDone(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md items-center gap-2"
      aria-label="Subscribe to Mekong Arc on Substack"
    >
      <label htmlFor="substack-email" className="sr-only">
        Email address
      </label>
      <input
        id="substack-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@startup.vc"
        className={`h-10 flex-1 rounded border px-3 text-sm outline-none transition ${
          dark
            ? "border-white/20 bg-white/5 text-white placeholder:text-slate-500 focus:border-sky"
            : "border-divider bg-canvas text-midnight placeholder:text-slate-400 focus:border-royal"
        }`}
      />
      <button
        type="submit"
        className="h-10 shrink-0 rounded bg-crimson px-4 text-sm font-bold text-white transition hover:bg-[#9d0017]"
      >
        {done ? "✓ Opening…" : "Subscribe"}
      </button>
    </form>
  );
}