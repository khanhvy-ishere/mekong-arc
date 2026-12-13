"use client";

import { useState } from "react";
import { IconCheck, IconCopy } from "@/components/DualToneIcons";

interface CitationButtonProps {
  title: string;
  url: string;
  label?: string;
  className?: string;
}

export function CitationButton({
  title,
  url,
  label = "Cite Source",
  className = "",
}: CitationButtonProps) {
  const [copied, setCopied] = useState(false);
  const citation = `Source: Mekong Arc, ${new Date().toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  })} — ${title} ${url}`;

  async function copy() {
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
      {copied ? "Copied" : label}
    </button>
  );
}