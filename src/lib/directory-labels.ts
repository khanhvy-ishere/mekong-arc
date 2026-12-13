import type { UiLang } from "@/lib/i18n";
import type { Fund } from "@/lib/directory";

/**
 * Translate directory table values (organization type, HQ location) to the
 * active UI language. Returns the original string if no translation exists.
 */
export function translateOrgType(type: Fund["organizationType"], lang: UiLang): string {
  if (lang === "vi") {
    const translations: Record<Fund["organizationType"], string> = {
      "VC Fund": "Quỹ VC",
      "Incubator / Accelerator": "Vườn ươm & Tăng tốc",
      "Ecosystem Support Fund": "Tổ chức Hỗ trợ",
    };
    return translations[type] || type;
  }
  return type;
}

export function translateHQ(hq: string, lang: UiLang): string {
  if (lang === "vi") {
    const translations: Record<string, string> = {
      Vietnam: "Việt Nam",
      "SEA Regional": "Khu vực ĐNÁ",
      Singapore: "Singapore",
      Japan: "Nhật Bản",
    };
    return translations[hq] || hq;
  }
  return hq;
}

/**
 * Format "Type · HQ" as a compact subtitle line for the directory table.
 */
export function formatOrgSubtitle(fund: Fund, lang: UiLang): string {
  return `${translateOrgType(fund.organizationType, lang)} · ${translateHQ(fund.hq, lang)}`;
}