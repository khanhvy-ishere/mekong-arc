"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Fund } from "@/lib/directory";
import { STAGES, SECTORS, HQ_LOCATIONS } from "@/config/site";
import { DirectoryTable } from "@/components/DirectoryTable";
import { IconSearch } from "@/components/DualToneIcons";
import { HybridModelBadge } from "@/components/HybridModelBadge";
import { t, useUiLang, type UiCopyKey } from "@/lib/i18n";

// Display grouping for the directory sections — keyed by organizationType.
const GROUPS: {
  key: Fund["organizationType"];
  labelKey: UiCopyKey;
  hintKey: UiCopyKey;
}[] = [
  {
    key: "VC Fund",
    labelKey: "groupVcFunds",
    hintKey: "groupVcFundsHint",
  },
  {
    key: "Incubator / Accelerator",
    labelKey: "groupIncubators",
    hintKey: "groupIncubatorsHint",
  },
  {
    key: "Ecosystem Support Fund",
    labelKey: "groupEcosystem",
    hintKey: "groupEcosystemHint",
  },
];

interface QuickFundFilterProps {
  funds: Fund[];
  /** Compact homepage preview: first 8 rows only, no pill filters, with a
   *  CTA to the full directory. */
  compact?: boolean;
  previewCount?: number;
}

const PREVIEW_ORDER = [
  "vsv-capital",
  "do-ventures",
  "thinkzone-ventures",
  "vinacapital-ventures",
  "monks-hill-ventures",
  "golden-gate-ventures",
  "antler-vietnam",
  "mekong-capital",
] as const;

function PillGroup({
  label,
  options,
  active,
  onToggle,
}: {
  label: string;
  options: readonly string[];
  active: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-[0.65rem] font-bold uppercase tracking-wider text-slate-500">
        {label}
      </span>
      {options.map((opt) => {
        const on = active.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            aria-pressed={on}
            className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
              on
                ? "border-royal bg-royal text-white"
                : "border-divider bg-canvas text-slate-600 hover:border-royal hover:text-royal"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export function QuickFundFilter({
  funds,
  compact = false,
  previewCount = 8,
}: QuickFundFilterProps) {
  const lang = useUiLang();
  const [keyword, setKeyword] = useState("");
  const [stages, setStages] = useState<string[]>([]);
  const [sectors, setSectors] = useState<string[]>([]);
  const [hqs, setHqs] = useState<string[]>([]);

  const toggle = (list: string[], setList: (v: string[]) => void) => (
    value: string,
  ) =>
    setList(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
    );

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return funds.filter((fund) => {
      if (stages.length && !fund.stages.some((s) => stages.includes(s)))
        return false;
      if (sectors.length && !fund.sectors.some((s) => sectors.includes(s)))
        return false;
      if (hqs.length && !hqs.includes(fund.hq)) return false;
      if (kw) {
        const haystack = [
          fund.name,
          fund.hq,
          ...fund.offices,
          ...fund.sectors,
          ...fund.notableVietnamPortfolio,
          fund.thesis.vi,
          fund.thesis.en,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });
  }, [funds, keyword, stages, sectors, hqs]);

  const hasActiveFilter = keyword || stages.length || sectors.length || hqs.length > 0;

  const clearAll = () => {
    setKeyword("");
    setStages([]);
    setSectors([]);
    setHqs([]);
  };

  // Compact preview: a fixed set of representative orgs, one flat table.
  // Title/subtitle ("Who's funding startups in Vietnam?") render above.
  if (compact) {
    const byId = new Map(funds.map((f) => [f.id, f]));
    const preview = PREVIEW_ORDER.map((id) => byId.get(id)).filter(
      (f): f is Fund => f !== undefined,
    );
    const rows = (preview.length > 0 ? preview : funds).slice(0, previewCount);

    return (
      <div className="rounded-lg border border-divider bg-canvas shadow-sm">
        <div className="border-b border-divider px-4 py-3">
          <p className="text-xs text-slate-500">
            {t("directoryPreviewNote", lang)}
          </p>
        </div>
        <DirectoryTable funds={rows} />
        <div className="border-t border-divider px-4 py-3 text-center">
          <Link
            href="/directory"
            className="text-sm font-bold text-royal transition hover:underline"
          >
            {t("viewAllOrganizations", lang).replace("{total}", String(funds.length))}
          </Link>
        </div>
      </div>
    );
  }

  const visibleGroups = GROUPS.filter((g) =>
    filtered.some((f) => f.organizationType === g.key),
  );

  return (
    <div className="rounded-lg border border-divider bg-canvas shadow-sm">
      <div className="flex items-center gap-2.5 rounded-t-lg border border-b-0 border-divider bg-canvas px-4 py-3 transition focus-within:border-royal focus-within:ring-2 focus-within:ring-royal/20">
        <IconSearch size={18} className="shrink-0 text-slate-600" />
        <label htmlFor="fund-search" className="sr-only">
          {t("searchFund", lang)}
        </label>
        <input
          id="fund-search"
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder={t("searchPlaceholder", lang)}
          className="w-full bg-transparent text-sm font-medium text-midnight outline-none placeholder:text-slate-500"
        />
        {hasActiveFilter && (
          <button
            type="button"
            onClick={clearAll}
            className="shrink-0 text-xs font-semibold text-crimson hover:underline"
          >
            {t("clearAll", lang)}
          </button>
        )}
      </div>
      <div className="flex flex-col gap-3 border-x border-divider px-4 py-3 sm:flex-row sm:flex-wrap">
        <PillGroup
          label={t("stage", lang)}
          options={STAGES}
          active={stages}
          onToggle={toggle(stages, setStages)}
        />
        <PillGroup
          label={t("sector", lang)}
          options={SECTORS}
          active={sectors}
          onToggle={toggle(sectors, setSectors)}
        />
        <PillGroup
          label={t("headquarters", lang)}
          options={HQ_LOCATIONS}
          active={hqs}
          onToggle={toggle(hqs, setHqs)}
        />
      </div>
      <div className="rounded-b-lg border border-divider">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-divider px-4 py-2 text-xs font-semibold text-slate-500">
          <span>
            {t("showingOf", lang)
              .replace("{shown}", String(filtered.length))
              .replace("{total}", String(funds.length))}
          </span>
          <span className="flex items-center gap-3">
            <span className="text-slate-400">{t("dataVerified", lang)}</span>
            <a
              href="#newsletter"
              className="inline-flex items-center gap-1 rounded border border-divider bg-offwhite px-2 py-1 text-[0.7rem] font-semibold text-royal transition hover:border-royal"
            >
              {lang === "vi"
                ? "📧 Nhận file CSV / Notion đầy đủ qua Email"
                : "📧 Get Full CSV / Notion Export via Email"}
            </a>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearAll}
                className="font-semibold text-crimson hover:underline"
              >
                {t("clearAll", lang)}
              </button>
            )}
          </span>
        </div>

        {visibleGroups.length === 0 && (
          <DirectoryTable funds={[]} bare />
        )}

        {visibleGroups.map((group, gi) => {
          const groupFunds = filtered.filter(
            (f) => f.organizationType === group.key,
          );
          return (
            <section
              key={group.key}
              className={gi > 0 ? "border-t border-divider" : ""}
              aria-label={t(group.labelKey, lang)}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 px-4 pb-1 pt-4">
                <h3 className="font-display text-base font-bold text-midnight">
                  {t(group.labelKey, lang)}
                  <span className="ml-2 align-middle text-xs font-semibold text-slate-400">
                    {groupFunds.length}
                  </span>
                </h3>
                {group.key === "Incubator / Accelerator" && (
                  <HybridModelBadge />
                )}
                <p className="text-[0.7rem] text-slate-500">
                  {t(group.hintKey, lang)}
                </p>
              </div>
              {/* Caption appears once per page — only the first group's
                  table renders it; siblings set hideCaption. */}
              <DirectoryTable funds={groupFunds} bare hideCaption={gi > 0} />
            </section>
          );
        })}
      </div>
    </div>
  );
}