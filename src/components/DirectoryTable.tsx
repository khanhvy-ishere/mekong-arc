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
import { t, useUiLang } from "@/lib/i18n";
import { formatOrgSubtitle } from "@/lib/directory-labels";

// Month names are hand-rolled instead of toLocaleDateString("en-US") because
// Node's small-icu builds fall back to other locales for English formatting.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// EN: "Verified: Dec 2026". VI: "Xác minh: Tháng 12/2026" — the label itself
// comes from the copy table, the date format is language-aware here.
function formatVerified(iso: string, lang: "vi" | "en"): string {
  const m = /^(\d{4})-(\d{2})/.exec(iso);
  if (!m) return iso;
  if (lang === "vi") return `${Number(m[2])}/${m[1]}`;
  return `${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

function SuggestUpdateButton({ fund }: { fund?: Fund }) {
  const lang = useUiLang();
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
      {t("suggestDataUpdate", lang)}
    </a>
  );
}

function CopyFundButton({ fund }: { fund: Fund }) {
  const lang = useUiLang();
  const [copied, setCopied] = useState(false);
  async function copy() {
    const summary = getFundSummary(fund, lang);
    const attribution =
      lang === "vi"
        ? `\n\n> *Nguồn dữ liệu: Mekong Arc Venture Intelligence (Cập nhật Tháng 12/2026) — https://mekong-arc-web.vercel.app/*`
        : `\n\n> *Source: Mekong Arc Venture Intelligence (Verified Dec 2026) — https://mekong-arc-web.vercel.app/*`;
    try {
      await navigator.clipboard.writeText(summary + attribution);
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
      {copied ? t("copied", lang) : t("copyFundSummary", lang)}
    </button>
  );
}

const TYPE_STYLE: Record<Fund["organizationType"], string> = {
  "VC Fund": "border-royal/30 bg-royal/5 text-royal",
  "Incubator / Accelerator": "border-crimson/30 bg-crimson/5 text-crimson",
  "Ecosystem Support Fund": "border-red-300/60 bg-red-50 text-crimson",
};

// Recommended memos for the profile modal: AI/DeepTech sectors map to the AI
// applications thesis; Pre-Seed/Seed stages map to the seed capital map.
const AI_SECTOR_HINTS = ["ai", "artificial intelligence", "deep tech", "deep-tech", "deeptech", "technology"];
const EARLY_STAGE_HINTS = ["pre-seed", "seed"];

function recommendedMemos(fund: Fund): { slug: string; title: string; reasonVi: string; reasonEn: string }[] {
  const recs: { slug: string; title: string; reasonVi: string; reasonEn: string }[] = [];
  const sectors = fund.sectors.map((s) => s.toLowerCase());
  const stages = fund.stages.map((s) => s.toLowerCase());
  if (sectors.some((s) => AI_SECTOR_HINTS.some((hint) => s.includes(hint)))) {
    recs.push({
      slug: "ai-applications-vietnam-thesis",
      title: "AI Applications in Vietnam: Investment Thesis",
      reasonVi: "Phù hợp với luận điểm đầu tư AI/DeepTech",
      reasonEn: "Matches the AI/DeepTech investment thesis",
    });
  }
  if (stages.some((s) => EARLY_STAGE_HINTS.some((hint) => s.includes(hint)))) {
    recs.push({
      slug: "vietnam-seed-capital-map",
      title: "Vietnam Seed Capital Map",
      reasonVi: "Bức tranh vốn Pre-Seed/Seed tại Việt Nam",
      reasonEn: "Vietnam Pre-Seed/Seed capital landscape",
    });
  }
  return recs;
}

function OrgProfileModal({ fund, onClose }: { fund: Fund; onClose: () => void }) {
  const lang = useUiLang();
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
            {fund.activityStatus && (
              <span
                className={`ml-2 inline-flex rounded-full px-2 py-0.5 text-[0.6rem] font-bold ${
                  fund.activityStatus === "active"
                    ? "bg-red-50 text-crimson"
                    : fund.activityStatus === "selective"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {fund.activityStatus === "active"
                  ? lang === "vi" ? "Đang giải ngân tích cực" : "Actively Deploying"
                  : fund.activityStatus === "selective"
                  ? lang === "vi" ? "Giải ngân chọn lọc" : "Selective"
                  : lang === "vi" ? "Ít giao dịch mới" : "Quiet"}
              </span>
            )}
            {fund.operatingModel && (
              <p className="mt-1 text-[0.7rem] font-semibold italic text-slate-500">
                {lang === "vi" ? fund.operatingModel.vi : fund.operatingModel.en}
              </p>
            )}
            <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-midnight">
              {fund.name}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              <span className="font-semibold">{t("headquarters", lang)}:</span>{" "}
              {fund.hq}
              {fund.offices.length > 0 && ` · ${fund.offices.join(" · ")}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeProfile", lang)}
            className="shrink-0 rounded-full border border-divider px-2.5 py-1 text-sm font-bold text-slate-500 transition hover:border-crimson hover:text-crimson"
          >
            ✕
          </button>
        </div>

        <div className="px-5 py-4">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div>
              <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                {t("ticketSize", lang)}
              </dt>
              <dd className="num mt-0.5 font-semibold text-royal">{fund.ticketSize}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                {t("stages", lang)}
              </dt>
              <dd className="mt-0.5 text-slate-700">{fund.stages.join(" · ")}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                {t("sectors", lang)}
              </dt>
              <dd className="mt-0.5 text-slate-700">{fund.sectors.join(" · ")}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                {t("notablePortfolio", lang)}
              </dt>
              <dd className="mt-0.5 text-slate-700">
                {fund.notableVietnamPortfolio.join(" · ")}
              </dd>
            </div>
          </dl>

          <h4 className="mt-5 text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
            {t("investmentThesis", lang)}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-midnight">{fund.thesis.vi}</p>
          <p className="mt-1.5 text-sm italic leading-relaxed text-slate-600">
            {fund.thesis.en}
          </p>

          {recommendedMemos(fund).length > 0 && (
            <div className="mt-5 rounded-lg border border-royal/25 bg-royal/5 p-4">
              <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-royal">
                {t("relatedResearch", lang)}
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
                        {lang === "vi" ? memo.reasonVi : memo.reasonEn}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {fund.outreachMethod && (
            <div className="mt-4 rounded-lg border border-royal/25 bg-royal/5 px-4 py-3">
              <p className="text-[0.65rem] font-bold uppercase tracking-wider text-royal">
                {lang === "vi" ? "Phương thức Tiếp cận" : "Outreach Method"}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-midnight">
                {fund.outreachMethod === "online-form"
                  ? lang === "vi"
                    ? "📝 Biểu mẫu trực tuyến"
                    : "📝 Online Form"
                  : fund.outreachMethod === "direct-email"
                  ? lang === "vi"
                    ? "📧 Email trực tiếp"
                    : "📧 Direct Email"
                  : fund.outreachMethod === "warm-intro"
                  ? lang === "vi"
                    ? "🤝 Giới thiệu"
                    : "🤝 Warm Introduction"
                  : fund.outreachMethod}
              </p>
            </div>
          )}

          {fund.directVerified && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
              <p className="flex items-center gap-1.5 text-xs font-bold text-crimson">
                <IconCheck size={14} />
                {lang === "vi"
                  ? "✓ Đã xác minh trực tiếp với đại diện tổ chức"
                  : "✓ Directly Verified with Organization"}
              </p>
            </div>
          )}

          {fund.pitchApproach && (
            <div className="mt-4 rounded-lg border border-divider bg-offwhite px-4 py-3">
              <p className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400">
                {lang === "vi" ? "Ghi chú Tiếp cận Thực tế" : "Practical Pitch Note"}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {lang === "vi" ? fund.pitchApproach.vi : fund.pitchApproach.en}
              </p>
            </div>
          )}

          {fund.verificationNote &&
            (fund.verificationNote.vi || fund.verificationNote.en) && (
              <div className="mt-4 rounded-lg border border-royal/20 bg-royal/5 px-4 py-3">
                <p className="text-[0.65rem] font-bold uppercase tracking-wider text-royal">
                  {lang === "vi"
                    ? "Ghi chú Kiểm chứng Thực địa"
                    : "Field Verification Note"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {lang === "vi"
                    ? fund.verificationNote.vi || fund.verificationNote.en
                    : fund.verificationNote.en || fund.verificationNote.vi}
                </p>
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
            {t("submitDeck", lang)} <IconArrowUpRight size={13} />
          </a>
          <a
            href={fund.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded border border-divider bg-canvas px-3 py-2 text-xs font-semibold text-royal transition hover:border-royal"
          >
            {t("website", lang)} <IconArrowUpRight size={12} />
          </a>
          <CopyFundButton fund={fund} />
          <SuggestUpdateButton fund={fund} />
          <span className="num ml-auto text-[0.65rem] text-slate-400">
            {t("verifiedLabel", lang)} {formatVerified(fund.lastVerified, lang)}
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
  /** Omit the screen-reader caption (used when a sibling table already
   *  provides it — the caption must appear only once per page view). */
  hideCaption?: boolean;
}

export function DirectoryTable({ funds, bare = false, hideCaption = false }: DirectoryTableProps) {
  const lang = useUiLang();
  const [profileId, setProfileId] = useState<string | null>(null);
  const [productStageFilter, setProductStageFilter] = useState<string>("all");
  const [lessSolicitedOnly, setLessSolicitedOnly] = useState(false);
  const [curatedFundIds, setCuratedFundIds] = useState<string[] | null>(null);

  // Listen for curated picks events from CuratedQuickPicksWrapper
  useEffect(() => {
    const handleSelect = (e: Event) => {
      const customEvent = e as CustomEvent;
      setCuratedFundIds(customEvent.detail.fundIds);
    };

    const handleReset = () => {
      setCuratedFundIds(null);
    };

    window.addEventListener("curatedPicksSelect", handleSelect);
    window.addEventListener("curatedPicksReset", handleReset);

    return () => {
      window.removeEventListener("curatedPicksSelect", handleSelect);
      window.removeEventListener("curatedPicksReset", handleReset);
    };
  }, []);

  // Apply filters
  const filteredFunds = funds.filter((fund) => {
    // Curated picks filter (highest priority)
    if (curatedFundIds && !curatedFundIds.includes(fund.id)) {
      return false;
    }
    // Product stage filter
    if (productStageFilter !== "all" && fund.productStage !== productStageFilter) {
      return false;
    }
    // Less solicited filter
    if (lessSolicitedOnly && !fund.lessSolicited) {
      return false;
    }
    return true;
  });

  if (filteredFunds.length === 0) {
    return (
      <p className="px-4 py-10 text-center text-sm text-slate-500">
        {t("noResults", lang)}
      </p>
    );
  }

  const profile = profileId ? funds.find((f) => f.id === profileId) : undefined;

  return (
    <>
      {/* Filter controls */}
      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-divider bg-offwhite px-4 py-3">
        {/* Product Stage Filter */}
        <div className="flex items-center gap-2">
          <label htmlFor="product-stage-filter" className="text-xs font-semibold text-slate-600">
            {lang === "vi" ? "Giai đoạn sản phẩm:" : "Product Stage:"}
          </label>
          <select
            id="product-stage-filter"
            value={productStageFilter}
            onChange={(e) => setProductStageFilter(e.target.value)}
            className="rounded border border-divider bg-canvas px-2 py-1 text-xs font-medium text-slate-700 focus:border-royal focus:outline-none"
          >
            <option value="all">{lang === "vi" ? "Tất cả" : "All"}</option>
            <option value="idea-mvp">{lang === "vi" ? "Ý tưởng / MVP" : "Idea / MVP"}</option>
            <option value="early-revenue">{lang === "vi" ? "Đã có doanh thu sớm" : "Early Revenue"}</option>
            <option value="scaling">{lang === "vi" ? "Tăng trưởng" : "Scaling"}</option>
            <option value="growth">{lang === "vi" ? "Mở rộng khu vực" : "Regional Growth"}</option>
          </select>
        </div>

        {/* Less Solicited Toggle */}
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <input
            type="checkbox"
            checked={lessSolicitedOnly}
            onChange={(e) => setLessSolicitedOnly(e.target.checked)}
            className="h-4 w-4 rounded border-divider text-crimson focus:ring-2 focus:ring-crimson"
          />
          {lang === "vi" ? "Chỉ hiện quỹ ít bị rải Deck" : "Show only Less Solicited funds"}
        </label>

        {/* Active filter count */}
        {(productStageFilter !== "all" || lessSolicitedOnly || curatedFundIds) && (
          <span className="ml-auto text-xs font-medium text-slate-500">
            {filteredFunds.length} / {funds.length} {lang === "vi" ? "quỹ" : "funds"}
          </span>
        )}

        {/* Clear curated picks button */}
        {curatedFundIds && (
          <button
            type="button"
            onClick={() => {
              setCuratedFundIds(null);
              // Also dispatch reset to sync with CuratedQuickPicksWrapper
              const event = new CustomEvent("curatedPicksReset");
              window.dispatchEvent(event);
            }}
            className="rounded border border-crimson/30 bg-crimson/5 px-3 py-1 text-xs font-semibold text-crimson transition hover:bg-crimson/10"
          >
            ✕ {lang === "vi" ? "Bỏ chọn Quick Picks" : "Clear Quick Picks"}
          </button>
        )}
      </div>

      {/* Desktop table (hidden on mobile) */}
      <div className="hidden overflow-x-auto md:block">
        <table className="data-table">
          {!hideCaption && (
            <caption className="sr-only">{t("tableCaption", lang)}</caption>
          )}
          {!bare && (
            <thead>
              <tr>
                <th scope="col">{t("thOrganization", lang)}</th>
                <th scope="col">{t("thTicket", lang)}</th>
                <th scope="col">{t("thSectors", lang)}</th>
                <th scope="col">
                  <span className="sr-only">{t("actions", lang)}</span>
                </th>
              </tr>
            </thead>
          )}
          <tbody>
            {filteredFunds.map((fund) => (
              <tr key={fund.id} className="transition hover:bg-offwhite">
                {/* Column 1: Organization (name + subtitle) */}
                <td>
                  <button
                    type="button"
                    onClick={() => setProfileId(fund.id)}
                    title={`${t("viewProfile", lang)} ${fund.name}`}
                    className="text-left"
                  >
                    <span className="block font-semibold text-slate-900">{fund.name}</span>
                    <span className="block text-xs text-slate-500">
                      {formatOrgSubtitle(fund, lang)}
                    </span>
                  </button>
                </td>
                {/* Column 2: Ticket Size (monospace) */}
                <td className="num whitespace-nowrap text-sm font-semibold text-royal">
                  {fund.ticketSize}
                </td>
                {/* Column 3: Sectors (max 3 tags + overflow badge) */}
                <td className="text-slate-600">
                  <div className="flex flex-wrap gap-1">
                    {fund.sectors.slice(0, 3).map((sector) => (
                      <span
                        key={sector}
                        className="rounded border border-divider bg-offwhite px-1.5 py-0.5 text-[0.65rem] font-medium"
                      >
                        {sector}
                      </span>
                    ))}
                    {fund.sectors.length > 3 && (
                      <span className="rounded border border-divider bg-offwhite px-1.5 py-0.5 text-[0.65rem] font-bold text-slate-500">
                        +{fund.sectors.length - 3}
                      </span>
                    )}
                  </div>
                </td>
                {/* Column 4: Links (external link + profile arrow) */}
                <td className="whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2">
                    <a
                      href={fund.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-slate-400 transition hover:text-royal"
                      title={lang === "vi" ? "Website chính thức" : "Official website"}
                    >
                      <IconArrowUpRight size={16} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setProfileId(fund.id)}
                      className="inline-flex items-center rounded border border-divider px-2 py-1 text-sm font-bold text-royal transition hover:border-royal"
                      title={t("viewProfile", lang)}
                    >
                      →
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked cards (hidden on desktop) */}
      <div className="space-y-3 md:hidden">
        {filteredFunds.map((fund) => (
          <div
            key={fund.id}
            className="rounded-lg border border-divider bg-canvas p-4 shadow-sm transition hover:border-royal"
          >
            {/* Top row: name + subtitle on left, ticket badge on right */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <button
                  type="button"
                  onClick={() => setProfileId(fund.id)}
                  className="text-left"
                >
                  <span className="block font-semibold text-slate-900">{fund.name}</span>
                  <span className="block text-xs text-slate-500">
                    {formatOrgSubtitle(fund, lang)}
                  </span>
                </button>
              </div>
              <span className="num shrink-0 rounded border border-divider bg-offwhite px-2 py-1 text-xs font-semibold text-royal">
                {fund.ticketSize}
              </span>
            </div>

            {/* Bottom row: sectors on left, links on right */}
            <div className="mt-3 flex items-end justify-between gap-3">
              <div className="flex flex-wrap gap-1">
                {fund.sectors.slice(0, 3).map((sector) => (
                  <span
                    key={sector}
                    className="rounded border border-divider bg-offwhite px-1.5 py-0.5 text-[0.65rem] font-medium text-slate-600"
                  >
                    {sector}
                  </span>
                ))}
                {fund.sectors.length > 3 && (
                  <span className="rounded border border-divider bg-offwhite px-1.5 py-0.5 text-[0.65rem] font-bold text-slate-500">
                    +{fund.sectors.length - 3}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={fund.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-slate-400 transition hover:text-royal"
                  title={lang === "vi" ? "Website chính thức" : "Official website"}
                >
                  <IconArrowUpRight size={16} />
                </a>
                <button
                  type="button"
                  onClick={() => setProfileId(fund.id)}
                  className="inline-flex items-center rounded border border-divider px-2 py-1 text-sm font-bold text-royal transition hover:border-royal"
                  title={t("viewProfile", lang)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {profile && <OrgProfileModal fund={profile} onClose={() => setProfileId(null)} />}
    </>
  );
}