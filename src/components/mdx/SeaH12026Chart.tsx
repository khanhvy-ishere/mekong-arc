"use client";

import { useState } from "react";
import { useUiLang } from "@/lib/i18n";

type Tab = "funding" | "deals" | "sectors" | "vietnam";

interface BarDatum {
  label: string;
  labelVi?: string;
  value: number;
  valueDisplay: string;
  share?: string;
  note?: string;
  noteVi?: string;
  highlight?: boolean;
}

const FUNDING_DATA: BarDatum[] = [
  { label: "Singapore", value: 6646, valueDisplay: "$6,646M", share: "91.7%", note: "DayOne alone: $4,500M. Ex-DayOne: $2,146M (78%)", noteVi: "Riêng DayOne chiếm $4,500M; loại trừ DayOne còn $2,146M (78%)" },
  { label: "Malaysia", value: 203, valueDisplay: "$203M", share: "2.8%" },
  { label: "Thailand", labelVi: "Thái Lan", value: 130, valueDisplay: "$130M", share: "1.8%", note: "Amity Solutions: $100M", noteVi: "Riêng Amity Solutions chiếm $100M" },
  { label: "Indonesia", value: 104, valueDisplay: "$104M", share: "1.4%" },
  { label: "Vietnam", labelVi: "Việt Nam", value: 82, valueDisplay: "$82M", share: "1.1%", note: "Pharmacity alone: $50M", noteVi: "Riêng Pharmacity chiếm $50M", highlight: true },
  { label: "Philippines", value: 81, valueDisplay: "$81M", share: "1.1%", note: "Salmon alone: $60M", noteVi: "Riêng Salmon chiếm $60M" },
  { label: "Cambodia", labelVi: "Campuchia", value: 0, valueDisplay: "$0M (undisclosed)", share: "0%", note: "Not disclosed", noteVi: "Chưa công bố" },
];

const DEALS_DATA: BarDatum[] = [
  { label: "Singapore", value: 145, valueDisplay: "145 deals", share: "66.8%" },
  { label: "Malaysia", value: 27, valueDisplay: "27 deals", share: "12.4%" },
  { label: "Thailand", labelVi: "Thái Lan", value: 10, valueDisplay: "10 deals", share: "4.6%" },
  { label: "Indonesia", value: 17, valueDisplay: "17 deals", share: "7.8%" },
  { label: "Vietnam", labelVi: "Việt Nam", value: 9, valueDisplay: "9 deals", share: "4.1%", highlight: true },
  { label: "Philippines", value: 7, valueDisplay: "7 deals", share: "3.2%" },
  { label: "Cambodia", labelVi: "Campuchia", value: 2, valueDisplay: "2 deals", share: "0.9%" },
];

const SECTORS_DATA: BarDatum[] = [
  { label: "Fintech", value: 41, valueDisplay: "41 deals ($874M)", share: "18.9%", note: "Airwallex $320M, Atome $149M" },
  { label: "Data Analytics & AI/ML", value: 33, valueDisplay: "33 deals ($295M)", share: "15.2%", note: "+127% value; 17 Agentic AI deals", noteVi: "+127% giá trị; 17 deals Agentic AI", highlight: true },
  { label: "Health Tech", value: 22, valueDisplay: "22 deals ($73M)", share: "10.1%" },
  { label: "Software & IT", value: 11, valueDisplay: "11 deals ($691M)", share: "5.1%", note: "Supabase $500M, EPG $100M" },
  { label: "E-commerce", value: 11, valueDisplay: "11 deals ($118M)", share: "5.1%" },
  { label: "Green Tech", value: 8, valueDisplay: "8 deals ($62M)", share: "3.7%" },
  { label: "HR Tech", value: 6, valueDisplay: "6 deals", share: "2.8%", note: "Total undisclosed", noteVi: "Chưa công bố tổng" },
  { label: "Agritech", value: 6, valueDisplay: "6 deals", share: "2.8%", note: "Total undisclosed", noteVi: "Chưa công bố tổng" },
  { label: "Manufacturing", value: 5, valueDisplay: "5 deals ($161M)", share: "2.3%" },
  { label: "Marketing Tech", value: 5, valueDisplay: "5 deals ($65M)", share: "2.3%" },
];

const VIETNAM_DATA: BarDatum[] = [
  { label: "Pharmacity", value: 50.0, valueDisplay: "$50.0M", note: "Healthcare · Private Equity" },
  { label: "Stride", value: 15.0, valueDisplay: "$15.0M", note: "Green tech · Series B" },
  { label: "Ekko", value: 4.2, valueDisplay: "$4.2M", note: "Fintech · Seed" },
  { label: "Nami Technology", value: 4.0, valueDisplay: "$4.0M", note: "Data & AI/ML · Seed", highlight: true },
  { label: "Dat Bike", value: 4.0, valueDisplay: "$4.0M", note: "Mobility tech · Venture" },
  { label: "Kaisar Network", value: 3.0, valueDisplay: "$3.0M", note: "Software & IT · Pre-Seed" },
  { label: "Panthera Global", value: 1.5, valueDisplay: "$1.5M", note: "Gaming · Seed" },
  { label: "BlockchainWork", value: 0.14, valueDisplay: "$0.14M", note: "HR tech · Seed" },
];

const TABS: { key: Tab; vi: string; en: string }[] = [
  { key: "funding", vi: "Vốn theo Quốc gia ($M)", en: "Funding by Country ($M)" },
  { key: "deals", vi: "Số thương vụ theo Quốc gia", en: "Deals by Country" },
  { key: "sectors", vi: "Top Lĩnh vực ĐNÁ", en: "Top SEA Sectors" },
  { key: "vietnam", vi: "Việt Nam H1/2026 ($M)", en: "Vietnam H1/2026 Deals ($M)" },
];

function getData(tab: Tab): BarDatum[] {
  switch (tab) {
    case "funding": return FUNDING_DATA;
    case "deals": return DEALS_DATA;
    case "sectors": return SECTORS_DATA;
    case "vietnam": return VIETNAM_DATA;
  }
}

function barColor(datum: BarDatum): string {
  if (datum.highlight) return "#059669";
  return "#0F172A";
}

export function SeaH12026Chart() {
  const lang = useUiLang();
  const [activeTab, setActiveTab] = useState<Tab>("funding");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const data = getData(activeTab);
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const hovered = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div className="my-6 rounded-lg border border-slate-200 bg-white p-5">
      {/* Tab switcher */}
      <div className="mb-4 flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); setHoveredIdx(null); }}
            className={`rounded px-3 py-1.5 text-xs font-bold transition ${
              activeTab === tab.key
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {lang === "vi" ? tab.vi : tab.en}
          </button>
        ))}
      </div>

      {/* Horizontal bars */}
      <div className="space-y-2">
        {data.map((datum, idx) => {
          const widthPct = maxVal > 0 ? Math.max((datum.value / maxVal) * 100, 2) : 2;
          const color = barColor(datum);
          const label = lang === "vi" && datum.labelVi ? datum.labelVi : datum.label;

          return (
            <div
              key={datum.label}
              className="group flex cursor-pointer items-center gap-3"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => setHoveredIdx(idx)}
            >
              <span className="w-28 shrink-0 truncate text-right text-xs font-medium text-slate-600 sm:w-36">
                {label}
              </span>
              <div className="relative flex-1">
                <div
                  className="h-6 rounded-sm transition-all duration-200"
                  style={{
                    width: `${widthPct}%`,
                    backgroundColor: color,
                    opacity: hoveredIdx === idx ? 1 : 0.85,
                  }}
                />
              </div>
              <span className="w-24 shrink-0 text-xs font-bold text-slate-700 sm:w-28">
                {datum.valueDisplay}
              </span>
            </div>
          );
        })}
      </div>

      {/* Detail panel on hover/click */}
      {hovered && (
        <div className="mt-4 rounded border border-slate-100 bg-slate-50 px-4 py-3">
          <p className="text-sm font-bold text-slate-800">
            {lang === "vi" && hovered.labelVi ? hovered.labelVi : hovered.label}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            <span className="font-semibold">{hovered.valueDisplay}</span>
            {hovered.share && (
              <span className="ml-2 text-slate-400">
                ({lang === "vi" ? "tỷ trọng" : "share"}: {hovered.share})
              </span>
            )}
          </p>
          {(lang === "vi" ? hovered.noteVi : hovered.note) && (
            <p className="mt-1 text-xs italic text-slate-500">
              {lang === "vi" ? hovered.noteVi : hovered.note}
            </p>
          )}
        </div>
      )}

      {/* Source attribution */}
      <p className="mt-4 border-t border-slate-100 pt-3 text-[0.65rem] leading-relaxed text-slate-400">
        {lang === "vi" ? (
          <>
            Nguồn dữ liệu: Báo cáo Southeast Asia Startup Funding H1 2026 — DealStreetAsia – DATA VANTAGE & Kickstart Ventures (
            <a
              href="https://drive.google.com/file/d/1jvHCfBEHf1SZa8_rfbREDyEUsSQsyxxM/view"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-600"
            >
              Xem tài liệu gốc trên Google Drive ↗
            </a>
            )
          </>
        ) : (
          <>
            Source: Southeast Asia Startup Funding H1 2026 Report — DealStreetAsia – DATA VANTAGE & Kickstart Ventures (
            <a
              href="https://drive.google.com/file/d/1jvHCfBEHf1SZa8_rfbREDyEUsSQsyxxM/view"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-600"
            >
              View original PDF on Google Drive ↗
            </a>
            )
          </>
        )}
      </p>
    </div>
  );
}