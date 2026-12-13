"use client";

import { useState } from "react";
import type { Fund } from "@/lib/directory";
import { getFundSummary } from "@/lib/directory";
import { IconArrowUpRight, IconCheck, IconChevron, IconCopy } from "@/components/DualToneIcons";

function CopyFundButton({ fund }: { fund: Fund }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(getFundSummary(fund));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        copy();
      }}
      className="inline-flex items-center gap-1 rounded border border-divider bg-offwhite px-2 py-1 text-[0.7rem] font-semibold text-midnight transition hover:border-royal hover:text-royal"
    >
      {copied ? <IconCheck size={12} /> : <IconCopy size={12} />}
      {copied ? "Copied" : "Copy Fund Summary"}
    </button>
  );
}

export function DirectoryTable({ funds }: { funds: Fund[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  if (funds.length === 0) {
    return (
      <p className="px-4 py-10 text-center text-sm text-slate-500">
        No funds match your filters. Try removing a filter or clearing the
        keyword.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <caption className="sr-only">
          Vietnam & SEA venture capital fund directory — filterable by keyword,
          stage, sector and headquarters
        </caption>
        <thead>
          <tr>
            <th scope="col">Fund</th>
            <th scope="col">HQ</th>
            <th scope="col">Stages</th>
            <th scope="col">Ticket</th>
            <th scope="col">Sectors</th>
            <th scope="col">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {funds.map((fund) => {
            const open = openId === fund.id;
            return (
              <tr
                key={fund.id}
                onClick={() => setOpenId(open ? null : fund.id)}
                className="cursor-pointer transition hover:bg-offwhite"
                aria-expanded={open}
              >
                <td className="font-bold text-midnight">
                  <span className="inline-flex items-center gap-1.5">
                    {fund.name}
                    <IconChevron
                      size={14}
                      className={`transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </span>
                </td>
                <td className="whitespace-nowrap text-slate-600">{fund.hq}</td>
                <td className="text-slate-600">{fund.stages.join(" · ")}</td>
                <td className="whitespace-nowrap font-semibold text-royal">
                  {fund.ticketSize}
                </td>
                <td className="text-slate-600">{fund.sectors.join(" · ")}</td>
                <td className="whitespace-nowrap text-right">
                  <a
                    href={fund.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded border border-divider px-2 py-1 text-[0.7rem] font-semibold text-royal transition hover:border-royal"
                  >
                    Website <IconArrowUpRight size={12} />
                  </a>
                </td>
              </tr>
            );
          })}
          {openId &&
            (() => {
              const fund = funds.find((f) => f.id === openId);
              if (!fund) return null;
              return (
                <tr className="!bg-offwhite">
                  <td colSpan={6} className="px-6 py-5">
                    <div className="grid gap-4 md:grid-cols-[1fr_auto]">
                      <div>
                        <h4 className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-500">
                          Investment Thesis
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-midnight">
                          {fund.thesis.vi}
                        </p>
                        <p className="mt-1 text-sm italic leading-relaxed text-slate-600">
                          {fund.thesis.en}
                        </p>
                        <h4 className="mt-4 text-[0.65rem] font-bold uppercase tracking-wider text-slate-500">
                          Notable Portfolio
                        </h4>
                        <p className="mt-1 text-sm text-slate-700">
                          {fund.notableVietnamPortfolio.join(" · ")}
                        </p>
                        <h4 className="mt-4 text-[0.65rem] font-bold uppercase tracking-wider text-slate-500">
                          Offices
                        </h4>
                        <p className="mt-1 text-sm text-slate-700">
                          {fund.offices.join(" · ")}
                        </p>
                      </div>
                      <div className="flex flex-col items-start gap-2 md:items-end">
                        <a
                          href={fund.submissionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded bg-crimson px-3 py-2 text-xs font-bold text-white transition hover:bg-[#9d0017]"
                        >
                          Submit Deck <IconArrowUpRight size={13} />
                        </a>
                        <CopyFundButton fund={fund} />
                        <p className="text-[0.65rem] text-slate-400">
                          Last verified {fund.lastVerified}
                        </p>
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })()}
        </tbody>
      </table>
    </div>
  );
}