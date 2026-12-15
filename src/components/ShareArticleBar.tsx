"use client";

import { useState } from "react";
import { useUiLang } from "@/lib/i18n";

interface ShareArticleBarProps {
  title: string;
  url: string;
}

// Share bar with Copy Link, Zalo, and LinkedIn buttons
export function ShareArticleBar({ title, url }: ShareArticleBarProps) {
  const lang = useUiLang();
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  function handleZaloShare() {
    // Open Zalo share dialog or fallback to copy with instruction
    const zaloUrl = `https://zalo.me/share?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
    window.open(zaloUrl, "_blank", "noopener,noreferrer");
  }

  function handleLinkedInShare() {
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(linkedinUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="not-prose my-6 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-3">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {lang === "vi" ? "Chia sẻ bài viết:" : "Share article:"}
      </span>

      {/* Copy Link Button */}
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-crimson hover:text-crimson"
        aria-label={lang === "vi" ? "Sao chép liên kết" : "Copy link"}
      >
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            ? "Sao chép Link"
            : "Copy Link"}
      </button>

      {/* Zalo Share Button */}
      <button
        type="button"
        onClick={handleZaloShare}
        className="inline-flex items-center gap-1.5 rounded border border-blue-300 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
        aria-label={lang === "vi" ? "Chia sẻ qua Zalo" : "Share via Zalo"}
      >
        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
        </svg>
        {lang === "vi" ? "Zalo" : "Zalo"}
      </button>

      {/* LinkedIn Share Button */}
      <button
        type="button"
        onClick={handleLinkedInShare}
        className="inline-flex items-center gap-1.5 rounded border border-blue-600 bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
        aria-label={lang === "vi" ? "Chia sẻ lên LinkedIn" : "Share on LinkedIn"}
      >
        <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.27c-.96 0-1.75-.79-1.75-1.73s.79-1.75 1.75-1.75 1.75.79 1.75 1.75-.79 1.73-1.75 1.73zm13.5 12.27h-3v-5.6c0-3.37-4-3.11-4 0v5.6h-3v-11h3v1.77c1.39-2.58 7-2.77 7 2.47v6.76z" />
        </svg>
        LinkedIn
      </button>
    </div>
  );
}