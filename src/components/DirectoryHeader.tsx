"use client";

import { getOrgTypeCounts } from "@/lib/directory";
import { directoryData } from "@/lib/directory";
import { SITE_CONFIG } from "@/config/site";
import { t, useUiLang } from "@/lib/i18n";

// Directory masthead + footnote — language-reactive, honest counts straight
// from the dataset (20 VC funds · 8 incubators & accelerators · 2 support).
export function DirectoryHeader() {
  const lang = useUiLang();
  const taxonomy = getOrgTypeCounts();
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
        {t("directoryKicker", lang)}
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-midnight sm:text-4xl">
        {t("directoryTitle", lang)}
      </h1>
      <p className="num mt-3 max-w-3xl text-sm font-semibold leading-relaxed text-midnight">
        {t("directorySubtitle", lang)
          .replace("{total}", String(taxonomy.total))
          .replace("{vc}", String(taxonomy.vcFunds))
          .replace("{inc}", String(taxonomy.incubators))
          .replace("{eco}", String(taxonomy.ecosystemSupport))}
      </p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
        {t("directoryBody", lang).replace("{total}", String(taxonomy.total))}
      </p>
      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-500">
        {t("directoryHybridNote", lang)}
      </p>
    </>
  );
}

// Methodology + citation footnote — numbers stay exactly as verified.
export function DirectoryFootnote() {
  const lang = useUiLang();
  const methodology =
    lang === "vi"
      ? "Tổng hợp từ công bố công khai của quỹ, hồ sơ danh mục và báo cáo NIC/BCG/VPCA; kiểm tra thủ công từng dòng."
      : "Compiled from public fund disclosures, portfolio filings and NIC/BCG/VPCA reports; every row checked by hand.";
  return (
    <p className="mt-6 text-xs leading-relaxed text-slate-500">
      {methodology}{" "}
      {lang === "vi"
        ? "Xác minh lần cuối"
        : "Last verified"}{" "}
      {directoryData.metadata.lastVerified}. {lang === "vi" ? "Đơn vị tiền: USD. Trích dẫn:" : "Currency: USD. Cite as:"}{" "}
      <em>
        Mekong Arc VC Directory, verified {directoryData.metadata.lastVerified} —{" "}
        {SITE_CONFIG.url}/directory
      </em>
      .
    </p>
  );
}