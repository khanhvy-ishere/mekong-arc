"use client";

import { useState } from "react";
import { useUiLang } from "@/lib/i18n";

// SaaS Valuation Calculator — Rule of 40 + 2026-2027 valuation framework
// Pure React, no external dependencies
export function SaasValuationCalculator() {
  const lang = useUiLang();
  const [arr, setArr] = useState<string>("1000000");
  const [growth, setGrowth] = useState<string>("80");
  const [ebitdaMargin, setEbitdaMargin] = useState<string>("-20");

  // Calculate Rule of 40 score
  const growthNum = parseFloat(growth) || 0;
  const ebitdaNum = parseFloat(ebitdaMargin) || 0;
  const ruleOf40Score = growthNum + ebitdaNum;

  // Determine status based on Rule of 40
  let statusVi = "";
  let statusEn = "";
  let statusColor = "";

  if (ruleOf40Score < 40) {
    statusVi = "Dưới chuẩn";
    statusEn = "Below Standard";
    statusColor = "text-red-600 bg-red-50 border-red-200";
  } else if (ruleOf40Score <= 60) {
    statusVi = "Đạt chuẩn quỹ khu vực";
    statusEn = "Regional Fund Standard";
    statusColor = "text-amber-700 bg-amber-50 border-amber-200";
  } else {
    statusVi = "Nhóm dẫn đầu";
    statusEn = "Leading Group";
    statusColor = "text-green-700 bg-green-50 border-green-200";
  }

  // Calculate valuation range (4x-8x ARR)
  const arrNum = parseFloat(arr) || 0;
  const valuationLow = arrNum * 4;
  const valuationHigh = arrNum * 8;

  // Format currency
  function formatCurrency(value: number): string {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toFixed(0)}`;
  }

  return (
    <div className="not-prose my-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-bold text-slate-900">
        {lang === "vi"
          ? "Công cụ Tính Định giá SaaS & Rule of 40"
          : "SaaS Valuation & Rule of 40 Calculator"}
      </h3>

      <div className="grid gap-4 sm:grid-cols-3">
        {/* ARR Input */}
        <div>
          <label
            htmlFor="arr-input"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
          >
            {lang === "vi" ? "Doanh thu định kỳ năm (ARR)" : "Annual Recurring Revenue (ARR)"}
          </label>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-500">$</span>
            <input
              id="arr-input"
              type="number"
              value={arr}
              onChange={(e) => setArr(e.target.value)}
              className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm focus:border-crimson focus:outline-none"
              placeholder="1000000"
            />
          </div>
        </div>

        {/* Growth Rate Input */}
        <div>
          <label
            htmlFor="growth-input"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
          >
            {lang === "vi" ? "Tốc độ tăng trưởng (%)" : "Growth Rate (%)"}
          </label>
          <input
            id="growth-input"
            type="number"
            value={growth}
            onChange={(e) => setGrowth(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-crimson focus:outline-none"
            placeholder="80"
          />
        </div>

        {/* EBITDA Margin Input */}
        <div>
          <label
            htmlFor="ebitda-input"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
          >
            {lang === "vi" ? "Biên lợi nhuận EBITDA (%)" : "EBITDA Margin (%)"}
          </label>
          <input
            id="ebitda-input"
            type="number"
            value={ebitdaMargin}
            onChange={(e) => setEbitdaMargin(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-crimson focus:outline-none"
            placeholder="-20"
          />
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {/* Rule of 40 Score */}
        <div className={`rounded-lg border p-4 ${statusColor}`}>
          <p className="text-xs font-semibold uppercase tracking-wider opacity-75">
            {lang === "vi" ? "Điểm Rule of 40" : "Rule of 40 Score"}
          </p>
          <p className="mt-1 text-2xl font-bold">{ruleOf40Score.toFixed(0)}%</p>
          <p className="mt-1 text-sm font-medium">
            {lang === "vi" ? statusVi : statusEn}
          </p>
        </div>

        {/* Valuation Range */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            {lang === "vi"
              ? "Khung định giá tham chiếu (4x–8x ARR)"
              : "Reference Valuation Range (4x–8x ARR)"}
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {formatCurrency(valuationLow)} – {formatCurrency(valuationHigh)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {lang === "vi"
              ? "Dựa trên bội số thực tế 2026–2027"
              : "Based on actual 2026–2027 multiples"}
          </p>
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-4 rounded border border-slate-200 bg-blue-50 p-3">
        <p className="text-xs leading-relaxed text-slate-700">
          <strong>Rule of 40:</strong>{" "}
          {lang === "vi"
            ? "Chỉ số = Tăng trưởng doanh thu % + Biên lợi nhuận EBITDA %. Đạt 40% được coi là tiêu chuẩn sức khỏe doanh nghiệp SaaS lành mạnh."
            : "Score = Revenue Growth % + EBITDA Margin %. Reaching 40% is considered the standard for healthy SaaS business metrics."}
          <br />
          <strong className="mt-2 block">
            {lang === "vi"
              ? "Bội số định giá 4x–8x ARR phản ánh thực tế thị trường ĐNÁ 2026–2027 (giảm từ 10–15x năm 2021)."
              : "4x–8x ARR valuation multiples reflect SEA market reality 2026–2027 (down from 10–15x in 2021)."}
          </strong>
        </p>
      </div>
    </div>
  );
}