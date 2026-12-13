"use client";

import { useMemo, useState } from "react";
import type { Fund } from "@/lib/directory";
import { STAGES, SECTORS, HQ_LOCATIONS, ORG_TYPES } from "@/config/site";
import { DirectoryTable } from "@/components/DirectoryTable";
import { IconSearch } from "@/components/DualToneIcons";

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
  const [orgTypes, setOrgTypes] = useState<string[]>([]);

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
      if (orgTypes.length && !orgTypes.includes(fund.organizationType))
        return false;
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
  }, [funds, keyword, stages, sectors, hqs, orgTypes]);

  const hasActiveFilter =
    keyword || stages.length || sectors.length || hqs.length || orgTypes.length > 0;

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
              setOrgTypes([]);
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
        <PillGroup
          label="Type"
          options={ORG_TYPES}
          active={orgTypes}
          onToggle={toggle(orgTypes, setOrgTypes)}
        />
      </div>
      <div className="border-t border-divider">
        <div className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-slate-500">
          <span>
            {filtered.length} / {funds.length} funds
          </span>
          <span className="text-slate-400">
            Data verified 2026-12-13 · USD
          </span>
        </div>
        <DirectoryTable funds={filtered} />
      </div>
    </div>
  );
}