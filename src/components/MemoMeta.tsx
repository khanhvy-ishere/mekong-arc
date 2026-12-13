"use client";

import { formatMeta, useUiLang } from "@/lib/i18n";

// Memo header metadata line — fully language-reactive:
// VI: "8 phút đọc · Cập nhật 13/12/2026" · EN: "8 min read · Updated 2026-12-13"
export function MemoMeta({
  readingTime,
  lastUpdated,
}: {
  readingTime: string;
  lastUpdated: string;
}) {
  const lang = useUiLang();
  const meta = formatMeta(readingTime, lastUpdated, lang);
  const [prefix, date] = meta.split(" · ").slice(0, 2);
  const [label, ...rest] = (date ?? "").split(" ");
  return (
    <span className="num">
      {prefix} · {label}{" "}
      <time dateTime={lastUpdated}>{rest.join(" ")}</time>
    </span>
  );
}