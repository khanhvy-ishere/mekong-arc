"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Fund } from "@/lib/directory";
import { getFundSummary } from "@/lib/directory";
import { SITE_CONFIG } from "@/config/site";
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
} from "@/components/DualToneIcons";
import { DataDisclaimer } from "@/components/DataDisclaimer";

// Month names are hand-rolled instead of toLocaleDateString("en-US") because
// Node's small-icu builds fall back to other locales for English formatting.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatVerified(iso: string): string {
  const m = /^(\d{4})-(\d{2})/.exec(iso);
  if (!m) return iso;
  return `${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

function SuggestUpdateButton({ fund }: { fund?: Fund }) {
  const subject = encodeURIComponent(
    `[Mekong Arc Data Update] - ${fund ? fund.name : "VC Directory"}`,
  );
  const body = encodeURIComponent(
    `Fund: ${fund ? fund.name : ""}\nField to update: \nCurrent value: \nCorrect value: \nSource / evidence link: \n\nSubmitted via Mekong Arc directory (${SITE_CONFIG.url}/directory).`,
  );
  return (
    <a
      href={`mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`}
      onClick={(e) => e.stopPropagation()}
      className="inline-flex items-center gap-1 rounded border border-divider bg-offwhite px-2 py-1 text-[0.7rem] font-semibold text-midnight transition hover:border-royal hover:text-royal"
    >
      Suggest Data Update
    </a>
  );
}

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

const TYPE_STYLE: Record<Fund["organizationType"], string> = {
  "VC Fund": "border-royal/30 bg-royal/5 text-royal",
  "Incubator / Accelerator": "border-crimson/30 bg-crimson/5 text-crimson",
  "Ecosystem Support Fund": "border-emerald-300/60 bg-emerald-50 text-emerald-700",
};

// Recommended memos for the profile modal: AI/DeepTech sectors map to the AI
// applications thesis; Pre-Seed/Seed stages map to the seed capital map.
const AI_SECTOR_HINTS = ["ai", "artificial intelligence", "deep tech", "deep-tech", "deeptech", "technology"];
const EARLY_STAGE_HINTS = ["pre-seed", "seed"];

function recommendedMemos(fund: Fund): { slug: string; title: string; reason: string }[] {
  const recs: { slug: string; title: string; reason: string }[] = [];
  const sectors = fund.sectors.map((s) => s.toLowerCase());
  const stages = fund.stages.map((s) => s.toLowerCase());
  if (sectors.some((s) => AI_SECTOR_HINTS.some((hint) => s.includes(hint)))) {
    recs.push({
      slug: "ai-applications-vietnam-thesis",
      title: "AI Applications in Vietnam: Investment Thesis",
      reason: "Phù hợp với luận điểm đầu tư AI/DeepTech",
    });
  }
  if (stages.some((s) => EARLY_STAGE_HINTS.some((hint) => s.includes(hint)))) {
    recs.push({
      slug: "vietnam-seed-capital-map",
      title: "Vietnam Seed Capital Map",
      reason: "Bức tranh vốn Pre-Seed/Seed tại Việt Nam",
    });
  }
  return recs;
}

function OrgProfileModal({ fund, onClose }: { fund: Fund; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${fund.name} profile`}
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-midnight/60 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* panel */}
      <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-divider bg-canvas shadow-2xl">
        <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-divider bg-canvas px-5 py-4">
          <div>
            <span
              className={`inline-flex rounded-full border px-2 py-0.5 text-[0.6rem] font-bold ${TYPE_STYLE[fund.organizationType]}`}
            >
              {fund.organizationType}
            </span>
            <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-midnight">
              {fund.name}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {fund.hq}
              {fund.offices.length > 0 && ` · ${fund.offices.join(" · ")}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="shrink-0 rounded-full border border-divider px-2.5 py-1 text-sm font-bold text-slate-500 transition hover:border-crimson hover:text-crimson"
          >
            ✕
          </button>
        </div>

        <div className="px-5 py-4">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div>
              <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                Ticket Size
              </dt>
              <dd className="num mt-0.5 font-semibold text-royal">{fund.ticketSize}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                Stages
              </dt>
              <dd className="mt-0.5 text-slate-700">{fund.stages.join(" · ")}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                Sectors
              </dt>
              <dd className="mt-0.5 text-slate-700">{fund.sectors.join(" · ")}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                Notable Portfolio
              </dt>
              <dd className="mt-0.5 text-slate-700">
                {fund.notableVietnamPortfolio.join(" · ")}
              </dd>
            </div>
          </dl>

          <h4 className="mt-5 text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
            Investment Thesis
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-midnight">{fund.thesis.vi}</p>
          <p className="mt-1.5 text-sm italic leading-relaxed text-slate-600">
            {fund.thesis.en}
          </p>

          {recommendedMemos(fund).length > 0 && (
            <div className="mt-5 rounded-lg border border-royal/25 bg-royal/5 p-4">
              <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-royal">
                Đọc thêm / Related Research
              </p>
              <ul className="mt-2.5 space-y-2">
                {recommendedMemos(fund).map((memo) => (
                  <li key={memo.slug}>
                    <Link
                      href={`/insights/${memo.slug}`}
                      onClick={onClose}
                      className="group block"
                    >
                      <span className="flex items-start gap-1.5 text-sm font-bold text-midnight transition group-hover:text-royal">
                        {memo.title}
                        <IconArrowUpRight
                          size={13}
                          className="mt-0.5 shrink-0 opacity-60 transition group-hover:opacity-100"
                        />
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {memo.reason}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <DataDisclaimer compact />
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-divider bg-offwhite px-5 py-3.5">
          <a
            href={fund.submissionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded bg-crimson px-3 py-2 text-xs font-bold text-white transition hover:bg-[#9d0017]"
          >
            Submit Deck <IconArrowUpRight size={13} />
          </a>
          <a
            href={fund.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded border border-divider bg-canvas px-3 py-2 text-xs font-semibold text-royal transition hover:border-royal"
          >
            Website <IconArrowUpRight size={12} />
          </a>
          <CopyFundButton fund={fund} />
          <SuggestUpdateButton fund={fund} />
          <span className="num ml-auto text-[0.65rem] text-slate-400">
            Verified {formatVerified(fund.lastVerified)}
          </span>
        </div>
      </div>
    </div>
  );
}

interface DirectoryTableProps {
  funds: Fund[];
  /** Hide the repeated table header + suggest-update bar (used when the
   *  parent renders several grouped tables in one panel). */
  bare?: boolean;
}

export function DirectoryTable({ funds, bare = false }: DirectoryTableProps) {
  const [profileId, setProfileId] = useState<string | null>(null);

  if (funds.length === 0) {
    return (
      <p className="px-4 py-10 text-center text-sm text-slate-500">
        No organizations match your filters. Try removing a filter or clearing
        the keyword.
      </p>
    );
  }

  const profile = profileId ? funds.find((f) => f.id === profileId) : undefined;

  return (
    <>
      <div className="overflow-x-auto">
        <table className="data-table">
          <caption className="sr-only">
            Vietnam & SEA venture capital fund directory — filterable by
            keyword, stage, sector, organization type and headquarters. Click
            an organization name to open its profile.
          </caption>
          {!bare && (
            <thead>
              <tr>
                <th scope="col">Organization</th>
                <th scope="col">Type</th>
                <th scope="col">HQ</th>
                <th scope="col">Ticket</th>
                <th scope="col">Sectors</th>
                <th scope="col">Verified</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
          )}
          <tbody>
            {funds.map((fund) => (
              <tr key={fund.id} className="transition hover:bg-offwhite">
                <td className="font-bold text-midnight">
                  <button
                    type="button"
                    onClick={() => setProfileId(fund.id)}
                    title={`View ${fund.name} profile`}
                    className="text-left underline decoration-divider decoration-2 underline-offset-4 transition hover:text-royal hover:decoration-royal"
                  >
                    {fund.name}
                  </button>
                </td>
                <td className="whitespace-nowrap">
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[0.6rem] font-bold ${TYPE_STYLE[fund.organizationType]}`}
                  >
                    {fund.organizationType}
                  </span>
                </td>
                <td className="whitespace-nowrap text-slate-600">{fund.hq}</td>
                <td className="num whitespace-nowrap font-semibold text-royal">
                  {fund.ticketSize}
                </td>
                <td className="text-slate-600">{fund.sectors.join(" · ")}</td>
                <td className="whitespace-nowrap">
                  <span
                    className="num inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[0.65rem] font-bold text-emerald-700"
                    title={`Last verified: ${fund.lastVerified}`}
                  >
                    {`Verified: ${formatVerified(fund.lastVerified)}`}
                  </span>
                </td>
                <td className="whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <a
                      href={fund.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded border border-divider px-2 py-1 text-[0.7rem] font-semibold text-royal transition hover:border-royal"
                    >
                      Website <IconArrowUpRight size={12} />
                    </a>
                    <SuggestUpdateButton fund={fund} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {profile && <OrgProfileModal fund={profile} onClose={() => setProfileId(null)} />}
    </>
  );
}