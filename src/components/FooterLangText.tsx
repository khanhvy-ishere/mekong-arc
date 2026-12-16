"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { useUiLang, NAV_LINKS } from "@/lib/i18n";

// Footer value proposition — Failory voice, follows the EN|VI toggle.
// Technical architecture details live on /about, not the footer.
const VALUE_PROPOSITION = {
  vi: "Giúp founder gọi đúng quỹ, giúp nhà đầu tư nhìn rõ rủi ro và học từ các thất bại có thật. Mọi số liệu đều mở nguồn.",
  en: "We help founders find the right funds, investors see risk clearly, and everyone learn from real failures. Every number is sourced.",
} as const;

export function FooterText() {
  const lang = useUiLang();
  return <p>{VALUE_PROPOSITION[lang]}</p>;
}

// Footer tagline — one line, matching the active UI language (was previously
// EN + VI stacked, which mixed languages).
export function FooterTagline() {
  const lang = useUiLang();
  return <>{lang === "vi" ? SITE_CONFIG.taglineVi : SITE_CONFIG.taglineEn}</>;
}

// Footer navigation links — bilingual, follows EN|VI toggle.
export function FooterNavLinks() {
  const lang = useUiLang();
  return (
    <>
      {NAV_LINKS.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className="text-slate-300 hover:text-white">
            {lang === "vi" ? link.vi : link.en}
          </Link>
        </li>
      ))}
    </>
  );
}

// Footer section headers — bilingual.
export function FooterNavigateHeader() {
  const lang = useUiLang();
  return <>{lang === "vi" ? "Điều hướng" : "Navigate"}</>;
}

export function FooterConnectHeader() {
  const lang = useUiLang();
  return <>{lang === "vi" ? "Kết nối" : "Connect"}</>;
}

// Footer privacy/terms link — bilingual, follows EN|VI toggle.
export function FooterPrivacyLink() {
  const lang = useUiLang();
  return (
    <Link href="/privacy-terms" className="text-slate-300 hover:text-white">
      {lang === "vi" ? "Quyền riêng tư & Điều khoản" : "Privacy & Terms"}
    </Link>
  );
}

// Footer methodology link — makes /methodology discoverable without
// changing the primary nav (which maps to /about for methodology overview).
export function FooterMethodologyLink() {
  const lang = useUiLang();
  return (
    <Link href="/methodology" className="text-slate-300 hover:text-white">
      {lang === "vi" ? "Phương pháp Kiểm chứng Dữ liệu" : "Data Verification Methodology"}
    </Link>
  );
}