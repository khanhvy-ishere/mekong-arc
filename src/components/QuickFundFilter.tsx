"use client";

import { useMemo, useState } from "react";
import type { Fund } from "@/lib/directory";
import { STAGES, SECTORS, HQ_LOCATIONS } from "@/config/site";
import { DirectoryTable } from "@/components/DirectoryTable";
import { IconSearch } from "@/components/DualToneIcons";

// Display grouping for the directory sections — keyed by organizationType.
const GROUPS: {
  key: Fund["organizationType"];
  label: string;
  hint: string;
}[] = [
  {
    key: "VC Fund",
    label: "Venture Capital Funds",
    hint: "Investment funds writing checks across Vietnam & SEA",
  },
  {
    key: "Incubator / Accelerator",
    label: "Incubators & Accelerators",
    hint: "Programs building founders — grants, cohorts, pilots",
  },
  {
    key: "Ecosystem Support Fund",
    label: "Ecosystem Support",
    hint: "Non-profit & public-private readiness programs",
  },
];

interface QuickFundFilterProps {
  funds: Fund[];
  compact?: boolean;
}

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

export function QuickFundFilter({ funds, compact = false }: QuickFundFilterProps) {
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

  const visibleGroups = GROUPS.filter((g) =>
    filtered.some((f) => f.organizationType === g.key),
  );

  return (
    <div className="rounded-lg border border-divider bg-canvas shadow-sm">
      <div className="flex items-center gap-2 border-b border-divider px-4 py-3">
        <IconSearch size={18} />
        <label htmlFor="fund-search" className="sr-only">
          Search VC funds
        </label>
        <input
          id="fund-search"
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Tìm quỹ / search funds — name, sector, portfolio…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => {
              setKeyword("");
              setStages([]);
              setSectors([]);
              setHqs([]);
            }}
            className="shrink-0 text-xs font-semibold text-crimson hover:underline"
          >
            Clear all
          </button>
        )}
      </div>
      <div className={`flex flex-col gap-3 px-4 py-3 ${compact ? "" : "sm:flex-row sm:flex-wrap"}`}>
        <PillGroup
          label="Stage"
          options={STAGES}
          active={stages}
          onToggle={toggle(stages, setStages)}
        />
        <PillGroup
          label="Sector"
          options={SECTORS}
          active={sectors}
          onToggle={toggle(sectors, setSectors)}
        />
        <PillGroup
          label="HQ"
          options={HQ_LOCATIONS}
          active={hqs}
          onToggle={toggle(hqs, setHqs)}
        />
      </div>
      <div className="border-t border-divider">
        <div className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-slate-500">
          <span>
            {filtered.length} / {funds.length} organizations
          </span>
          <span className="text-slate-400">
            Data verified 2026-12-13 · USD
          </span>
        </div>

        {visibleGroups.length === 0 && (
          <DirectoryTable funds={[]} />
        )}

        {visibleGroups.map((group, gi) => {
          const groupFunds = filtered.filter(
            (f) => f.organizationType === group.key,
          );
          return (
            <section
              key={group.key}
              className={gi > 0 ? "border-t border-divider" : ""}
              aria-label={group.label}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 px-4 pb-1 pt-4">
                <h3 className="font-display text-base font-bold text-midnight">
                  {group.label}
                  <span className="ml-2 align-middle text-xs font-semibold text-slate-400">
                    {groupFunds.length}
                  </span>
                </h3>
                <p className="text-[0.7rem] text-slate-500">{group.hint}</p>
              </div>
              <DirectoryTable funds={groupFunds} bare />
            </section>
          );
        })}
      </div>
    </div>
  );
}