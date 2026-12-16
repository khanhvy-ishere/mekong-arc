"use client";

import { SITE_CONFIG } from "@/config/site";
import { useUiLang } from "@/lib/i18n";

interface NewsletterSignupProps {
  id?: string;
}

export function NewsletterSignup({ id }: NewsletterSignupProps) {
  const lang = useUiLang();

  return (
    <section
      id={id}
      className="mt-12 rounded-lg border border-royal/25 bg-royal/5 px-6 py-8"
    >
      <h3 className="font-display text-xl font-bold text-midnight">
        {lang === "vi"
          ? "Nhận trọn bộ dữ liệu Danh bạ Mekong Arc qua Email"
          : "Get the Full Mekong Arc Directory Dataset via Email"}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {lang === "vi"
          ? "Đăng ký nhận bản tin hàng tuần miễn phí để nhận liên kết tải trọn bộ bảng dữ liệu danh bạ Mekong Arc — quỹ VC, vườn ươm & tổ chức hỗ trợ tại Việt Nam (CSV / Notion export)."
          : "Subscribe to our free weekly newsletter to receive the download link for the complete Mekong Arc directory dataset — Vietnam VC funds, incubators & support orgs (CSV / Notion export)."}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {SITE_CONFIG.substackUrl ? (
          <a
            href={SITE_CONFIG.substackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded bg-crimson px-4 py-2 text-sm font-bold text-white transition hover:bg-[#9d0017]"
          >
            {lang === "vi" ? "Đăng ký miễn phí →" : "Subscribe Free →"}
          </a>
        ) : (
          <span className="text-xs text-slate-500">
            {lang === "vi"
              ? "(Substack chưa cấu hình — liên hệ trực tiếp qua email)"
              : "(Substack not configured — contact us directly via email)"}
          </span>
        )}
        <a
          href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
            lang === "vi"
              ? "[Yêu cầu] Trọn bộ dữ liệu Danh bạ Mekong Arc"
              : "[Request] Mekong Arc Full Directory Export"
          )}`}
          className="text-sm font-semibold text-royal hover:underline"
        >
          {lang === "vi" ? "Hoặc yêu cầu qua email" : "Or request via email"}
        </a>
      </div>
    </section>
  );
}