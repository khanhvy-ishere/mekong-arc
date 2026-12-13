"use client";

import { useState } from "react";
import { IconCheck, IconCopy } from "@/components/DualToneIcons";
import { t, useUiLang } from "@/lib/i18n";

function toGfmTable(table: HTMLTableElement): string {
  const rows = Array.from(table.querySelectorAll("tr")).map((tr) =>
    Array.from(tr.querySelectorAll("th, td")).map((cell) =>
      (cell.textContent ?? "").replace(/\s+/g, " ").trim(),
    ),
  );
  if (rows.length === 0) return "";
  const width = Math.max(...rows.map((r) => r.length));
  const header = rows[0];
  const divider = Array.from({ length: width }, () => "---");
  const body = rows.slice(1);
  return [header, divider, ...body]
    .map((r) => `| ${Array.from({ length: width }, (_, i) => r[i] ?? "").join(" | ")} |`)
    .join("\n");
}

// next-mdx-remote/rsc REPLACES the <table> element with this component and
// feeds its inner markup (thead/tbody/tr/th/td) as children — so the
// component must render a real <table> itself and pass children through.
export function MdxTable({ children }: { children?: React.ReactNode }) {
  const lang = useUiLang();
  const [copied, setCopied] = useState(false);

  async function copy() {
    const table = document.querySelector(".prose table");
    if (!(table instanceof HTMLTableElement)) return;
    const tableMarkdown = toGfmTable(table);
    const attribution =
      lang === "vi"
        ? `\n\n> *Nguồn dữ liệu: Mekong Arc Venture Intelligence (Cập nhật Tháng 12/2026) — https://mekong-arc-web.vercel.app/*`
        : `\n\n> *Source: Mekong Arc Venture Intelligence (Verified Dec 2026) — https://mekong-arc-web.vercel.app/*`;
    try {
      await navigator.clipboard.writeText(tableMarkdown + attribution);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <span className="mdx-table-wrap">
      <button
        type="button"
        onClick={copy}
        aria-label={t("copyTableAria", lang)}
        title={t("copyTableMarkdown", lang)}
        className="mdx-table-copy"
      >
        {copied ? <IconCheck size={12} /> : <IconCopy size={12} />}
        {copied ? t("copied", lang) : t("copyTableMarkdown", lang)}
      </button>
      <div className="mdx-table-scroller">
        <table>{children}</table>
      </div>
    </span>
  );
}