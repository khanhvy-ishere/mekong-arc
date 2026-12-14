"use client";

import { useState } from "react";
import { useUiLang } from "@/lib/i18n";

interface ForwardableBriefButtonProps {
  title: string;
  summary: string;
  url: string;
}

// Quick-copy button for sharing article briefs — copies a formatted summary
// with title, description, and URL to clipboard for quick forwarding.
export function ForwardableBriefButton({
  title,
  summary,
  url,
}: ForwardableBriefButtonProps) {
  const lang = useUiLang();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const brief = `${title}\n\n${summary}\n\nRead: ${url}`;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
      aria-label={lang === "vi" ? "Sao chép bản tóm tắt" : "Copy brief"}
    >
      <svg
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
      {copied
        ? lang === "vi"
          ? "Đã sao chép"
          : "Copied"
        : lang === "vi"
          ? "Chia sẻ nhanh"
          : "Share Brief"}
    </button>
  );
}