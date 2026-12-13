"use client";

import { useUiLang } from "@/lib/i18n";

interface AnalystTakeProps {
  executionSpeed?: string;
  gtmWedge?: string;
  keyRisk?: string;
  children?: React.ReactNode;
}

export function AnalystTake({
  executionSpeed,
  gtmWedge,
  keyRisk,
  children,
}: AnalystTakeProps) {
  const lang = useUiLang();

  const hasIndices = executionSpeed || gtmWedge || keyRisk;

  return (
    <div className="my-6 border-l-4 border-slate-900 bg-slate-50 p-5">
      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-900">
        {lang === "vi"
          ? "Góc nhìn Thẩm định (Analyst Take)"
          : "Analyst Take: Execution & Risk Assessment"}
      </p>

      {hasIndices && (
        <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-3">
          {executionSpeed && (
            <div>
              <span className="font-bold text-slate-400">
                {lang === "vi" ? "Tốc độ thực thi:" : "Execution Speed:"}
              </span>
              <p className="mt-0.5 text-slate-700">{executionSpeed}</p>
            </div>
          )}
          {gtmWedge && (
            <div>
              <span className="font-bold text-slate-400">
                {lang === "vi" ? "Mũi nhọn tiếp cận:" : "GTM Wedge:"}
              </span>
              <p className="mt-0.5 text-slate-700">{gtmWedge}</p>
            </div>
          )}
          {keyRisk && (
            <div>
              <span className="font-bold text-slate-400">
                {lang === "vi" ? "Rủi ro lớn nhất:" : "Key Risk:"}
              </span>
              <p className="mt-0.5 text-slate-700">{keyRisk}</p>
            </div>
          )}
        </div>
      )}

      {children && (
        <div className="mt-3 text-sm leading-relaxed text-slate-700">
          {children}
        </div>
      )}
    </div>
  );
}