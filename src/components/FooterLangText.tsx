"use client";

import { useUiLang } from "@/lib/i18n";

// Value proposition for founders / LPs / researchers — follows the EN|VI
// toggle. Technical architecture details live on /about, not the footer.
const VALUE_PROPOSITION = {
  vi: "Dữ liệu đầu tư mạo hiểm đã kiểm chứng, có nguồn trích dẫn minh bạch dành cho Founder, Quỹ đầu tư và Nhà nghiên cứu hệ sinh thái.",
  en: "Verified, citable venture intelligence and ecosystem benchmarks built for founders, LPs, and researchers.",
} as const;

export function FooterLangText() {
  const lang = useUiLang();
  return <p>{VALUE_PROPOSITION[lang]}</p>;
}