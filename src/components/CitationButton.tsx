"use client";

import { useState } from "react";
import { IconCheck, IconCopy } from "@/components/DualToneIcons";
import { t, useUiLang } from "@/lib/i18n";

interface CitationButtonProps {
  title: string;
  url: string;
  /** Explicit override; defaults to the UI-language "Cite Source" label. */
  label?: string;
  className?: string;
}

export function CitationButton({
  title,
  url,
  label,
  className = "",
}: CitationButtonProps) {
  const lang = useUiLang();
  const [copied, setCopied] = useState(false);
  const citation = `Source: Mekong Arc, ${new Date().toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  })} — ${title} ${url}`;

  async function copy(e: React.MouseEvent) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-1.5 rounded border border-divider bg-offwhite px-3 py-1.5 text-xs font-semibold text-midnight transition hover:border-royal hover:text-royal ${className}`}
    >
      {copied ? (
        <IconCheck size={14} />
      ) : (
        <IconCopy size={14} />
      )}
      {copied ? t("copied", lang) : (label ?? t("citeSource", lang))}
    </button>
  );
}