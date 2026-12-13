"use client";

import { useUiLang } from "@/lib/i18n";

interface VerificationBoxProps {
  claimTitle: string;
  publicClaim: string;
  groundTruth: string;
  sourceNote?: string;
}

export function VerificationBox({
  claimTitle,
  publicClaim,
  groundTruth,
  sourceNote,
}: VerificationBoxProps) {
  const lang = useUiLang();

  return (
    <div className="my-6 rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <p className="text-sm font-bold text-slate-700">{claimTitle}</p>
      </div>
      <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
        <div className="border-b border-slate-200 p-4 sm:border-b-0 sm:border-r">
          <p className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
            {lang === "vi" ? "Số liệu công bố" : "Public Narrative"}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {publicClaim}
          </p>
        </div>
        <div className="p-4">
          <p className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-600">
            {lang === "vi" ? "Thực tế kiểm chứng" : "Ground Truth"}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {groundTruth}
          </p>
          {sourceNote && (
            <p className="mt-2 text-xs italic text-slate-400">{sourceNote}</p>
          )}
        </div>
      </div>
    </div>
  );
}