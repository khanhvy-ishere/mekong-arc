"use client";

import { useUiLang } from "@/lib/i18n";
import { EDITORIAL_STANDARDS } from "@/data/editorial-standards";
import { IconBook, IconGlobe, IconChart } from "@/components/DualToneIcons";

const ICON_MAP = {
  verification: IconBook,
  sourcing: IconGlobe,
  execution: IconChart,
} as const;

export function EditorialStandards() {
  const lang = useUiLang();

  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-bold text-midnight">
        {lang === "vi" ? "Cách Mekong Arc Làm Việc" : "How We Work"}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {lang === "vi"
          ? "Ba tiêu chuẩn thẩm định thực tế mà mọi bài phân tích trên Mekong Arc đều tuân thủ."
          : "Three practical due-diligence standards that every Mekong Arc analysis adheres to."}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {EDITORIAL_STANDARDS.map((std) => {
          const Icon = ICON_MAP[std.icon];
          return (
            <div
              key={std.id}
              className="rounded-lg border border-divider bg-canvas p-5 shadow-sm"
            >
              <Icon size={24} />
              <h3 className="mt-3 text-sm font-extrabold uppercase tracking-wide text-midnight">
                {lang === "vi" ? std.titleVi : std.titleEn}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {lang === "vi" ? std.bodyVi : std.bodyEn}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}