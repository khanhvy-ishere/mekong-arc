// Global UI language preference (site chrome: nav, dropdown, filters,
// disclaimers). Memo *content* language stays per-URL (?lang=) because each
// memo has separate VI/EN files — the header toggle also swaps memo pages to
// their translation via translationSlug (see HeaderLangToggle).
import { useSyncExternalStore } from "react";

export type UiLang = "vi" | "en";

export const UI_LANG_STORAGE_KEY = "mekong-arc-lang";

export function getStoredUiLang(): UiLang {
  if (typeof window === "undefined") return "vi";
  try {
    const v = window.localStorage.getItem(UI_LANG_STORAGE_KEY);
    return v === "en" ? "en" : "vi";
  } catch {
    return "vi";
  }
}

export function storeUiLang(lang: UiLang) {
  try {
    window.localStorage.setItem(UI_LANG_STORAGE_KEY, lang);
  } catch {
    /* private mode — selection just won't persist */
  }
}

// Reactive UI-language hook — re-renders on the toggle's custom event and on
// cross-tab storage changes. SSR/getServerSnapshot always renders VI (the
// default language), matching the Navbar/HeaderLangToggle behavior.
export function useUiLang(): UiLang {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("storage", cb);
      window.addEventListener("ui-lang-change", cb);
      return () => {
        window.removeEventListener("storage", cb);
        window.removeEventListener("ui-lang-change", cb);
      };
    },
    getStoredUiLang,
    () => "vi",
  );
}

// Bilingual nav labels + category dropdown copy. "Phương pháp / Methodology"
// maps to the /about page (research methodology + standards).
export const NAV_LINKS: {
  href: string;
  vi: string;
  en: string;
}[] = [
  { href: "/", vi: "Trang chủ", en: "Home" },
  { href: "/insights", vi: "Chuyên đề", en: "Insights" },
  { href: "/directory", vi: "Danh bạ", en: "Directory" },
  { href: "/about", vi: "Phương pháp", en: "Methodology" },
];

export const INSIGHT_CATEGORY_ITEMS: {
  category: string;
  vi: string;
  en: string;
  descVi: string;
  descEn: string;
}[] = [
  {
    category: "Investment Thesis",
    vi: "Luận điểm Đầu tư",
    en: "Investment Thesis",
    descVi: "Phân tích chuyên sâu cơ hội, rủi ro & điều kiện bác bỏ theo ngành.",
    descEn: "Deep sector analysis of opportunity, risk & falsification triggers.",
  },
  {
    category: "Market Map",
    vi: "Bản đồ Thị trường",
    en: "Market Map",
    descVi: "Cấu trúc dòng vốn, phân tầng vòng gọi vốn & hệ sinh thái quỹ.",
    descEn: "Capital flows, funding-stage layers & the fund ecosystem.",
  },
  {
    category: "Weekly Signal",
    vi: "Bản tin Tín hiệu Tuần",
    en: "Weekly Signal",
    descVi: "Điểm tin dòng vốn, chương trình hỗ trợ & chính sách mới hàng tuần.",
    descEn: "Weekly capital flows, support programs & policy signals.",
  },
  {
    category: "Post-Mortem",
    vi: "Bảo tàng Thất bại",
    en: "Post-Mortem",
    descVi: "Giải phẫu các trường hợp thất bại thực tế & bài học phòng tránh.",
    descEn: "Autopsies of real failure cases & lessons to avoid them.",
  },
];

// ── UI chrome copy ────────────────────────────────────────────────────────
// Single source of truth for every chrome label that must flip entirely with
// the EN|VI toggle. t("key", lang) resolves the label for the given language.
const UI_COPY = {
  // Navbar dropdown / mobile menu
  allInsights: { vi: "Tất cả Chuyên đề →", en: "All Insights →" },
  insightsCategories: {
    vi: "Chuyên đề & Chuyên mục",
    en: "Insights & Categories",
  },

  // QuickFundFilter
  searchFund: { vi: "Tìm kiếm quỹ VC & tổ chức", en: "Search VC funds & organizations" },
  searchPlaceholder: {
    vi: "Tìm theo tên, ngành, danh mục đầu tư…",
    en: "Search by name, sector, portfolio…",
  },
  stage: { vi: "Giai đoạn", en: "Stage" },
  sector: { vi: "Lĩnh vực", en: "Sector" },
  headquarters: { vi: "Trụ sở", en: "Headquarters" },
  clearAll: { vi: "Xóa bộ lọc", en: "Clear all" },
  showingOf: {
    vi: "Đang hiển thị {shown} / {total} tổ chức",
    en: "Showing {shown} of {total} organizations",
  },
  dataVerified: { vi: "Dữ liệu xác minh 12/2026 · USD", en: "Data verified Dec 2026 · USD" },
  noResults: {
    vi: "Không có tổ chức nào khớp bộ lọc. Hãy thử bỏ bớt bộ lọc hoặc xóa từ khóa.",
    en: "No organizations match your filters. Try removing a filter or clearing the keyword.",
  },

  // Directory groups
  groupVcFunds: { vi: "Quỹ Đầu tư Mạo hiểm", en: "Venture Capital Funds" },
  groupVcFundsHint: {
    vi: "Các quỹ đầu tư giải ngân trên toàn Việt Nam & Đông Nam Á",
    en: "Investment funds writing checks across Vietnam & SEA",
  },
  groupIncubators: { vi: "Vườn ươm & Chương trình Tăng tốc", en: "Incubators & Accelerators" },
  groupIncubatorsHint: {
    vi: "Chương trình đồng hành cùng nhà sáng lập — tài trợ, cohort, pilot",
    en: "Programs building founders — grants, cohorts, pilots",
  },
  groupEcosystem: { vi: "Hỗ trợ Hệ sinh thái", en: "Ecosystem Support" },
  groupEcosystemHint: {
    vi: "Chương trình phi lợi nhuận & hợp tác công tư về năng lực khởi nghiệp",
    en: "Non-profit & public-private readiness programs",
  },

  // DirectoryTable
  tableCaption: {
    vi: "Danh bạ quỹ đầu tư mạo hiểm Việt Nam & Đông Nam Á — có thể lọc theo từ khóa, giai đoạn, lĩnh vực, loại hình tổ chức và trụ sở. Nhấp tên tổ chức để mở hồ sơ.",
    en: "Vietnam & SEA venture capital fund directory — filterable by keyword, stage, sector, organization type and headquarters. Click an organization name to open its profile.",
  },
  thOrganization: { vi: "Tổ chức", en: "Organization" },
  thType: { vi: "Loại hình", en: "Type" },
  thHeadquarters: { vi: "Trụ sở", en: "HQ" },
  thTicket: { vi: "Quy mô đầu tư", en: "Ticket" },
  thSectors: { vi: "Lĩnh vực", en: "Sectors" },
  thVerified: { vi: "Xác minh", en: "Verified" },
  actions: { vi: "Thao tác", en: "Actions" },
  website: { vi: "Website", en: "Website" },
  suggestDataUpdate: { vi: "Đề xuất cập nhật dữ liệu", en: "Suggest Data Update" },
  copyFundSummary: { vi: "Sao chép tóm tắt quỹ", en: "Copy Fund Summary" },
  copied: { vi: "Đã sao chép", en: "Copied" },
  citeSource: { vi: "Trích dẫn nguồn", en: "Cite Source" },
  copyTableMarkdown: { vi: "Sao chép bảng (Markdown)", en: "Copy Table (Markdown)" },
  copyTableAria: { vi: "Sao chép bảng dạng Markdown", en: "Copy table as Markdown" },
  closeProfile: { vi: "Đóng hồ sơ", en: "Close profile" },
  viewProfile: { vi: "Xem hồ sơ", en: "View" },

  // Org profile modal
  ticketSize: { vi: "Quy mô đầu tư", en: "Ticket Size" },
  stages: { vi: "Giai đoạn", en: "Stages" },
  sectors: { vi: "Lĩnh vực", en: "Sectors" },
  notablePortfolio: { vi: "Danh mục tiêu biểu", en: "Notable Portfolio" },
  investmentThesis: { vi: "Luận điểm đầu tư", en: "Investment Thesis" },
  relatedResearch: { vi: "Đọc thêm / Related Research", en: "Read more / Related Research" },
  submitDeck: { vi: "Nộp hồ sơ (Deck)", en: "Submit Deck" },
  verifiedLabel: { vi: "Xác minh", en: "Verified" },

  // Homepage
  heroSubheadline: {
    vi: "Memo đầu tư chứng minh được bằng bằng chứng thực chiến, thông tin thị trường đã kiểm chứng và danh bạ quỹ không ma sát dành cho Việt Nam & Đông Nam Á — song ngữ, sẵn sàng trích dẫn.",
    en: "Where founders and venture capital converge. Proof-of-work investment memos, verified market intelligence, and a zero-friction VC directory for Vietnam & SEA — bilingual, citation-ready.",
  },
  getMemos: { vi: "Nhận bản tin phân tích mới qua email", en: "Get new memos in your inbox" },
  featuredMemos: { vi: "Memo Nổi bật", en: "Featured Memos" },
  featuredMemosSub: {
    vi: "Nghiên cứu chứng minh bằng thực chiến · Song ngữ VI / EN · Trích dẫn 1 nút",
    en: "Proof-of-work research · VI / EN · 1-click citation",
  },
  allInsightsLink: { vi: "Tất cả Chuyên đề", en: "All insights" },
  updatedPrefix: { vi: "Cập nhật", en: "Updated" },
  pillarMemosTitle: { vi: "Memo Chứng minh Thực chiến", en: "Proof-of-Work Memos" },
  pillarMemosBody: {
    vi: "Memo nghiên cứu chuẩn đầu tư với điều hành BLUF — luận điểm, chỉ số và kịch bản phản biện (bear case).",
    en: "Investment-grade research memos with BLUF executive summaries — thesis, metrics, and red-team bear cases.",
  },
  pillarDirectoryTitle: { vi: "Danh bạ Quỹ Đã Kiểm chứng", en: "Verified VC Directory" },
  pillarDirectoryBody: {
    vi: "30 tổ chức hệ sinh thái Việt Nam & Đông Nam Á — 20 quỹ VC, 8 vườn ươm & chương trình tăng tốc, 2 tổ chức hỗ trợ — kèm quy mô đầu tư, giai đoạn, lĩnh vực và danh mục, xác minh 12/2026.",
    en: "30 Vietnam & SEA ecosystem organizations — 20 VC funds, 8 incubators & accelerators, 2 ecosystem support — with ticket sizes, stages, sectors and portfolio, verified Dec 2026.",
  },
  pillarIntelligenceTitle: {
    vi: "Dữ liệu Kiểm chứng, Trích dẫn Minh bạch",
    en: "Verified, Citable Intelligence",
  },
  pillarIntelligenceBody: {
    vi: "Dữ liệu đầu tư mạo hiểm đã kiểm chứng, có nguồn trích dẫn minh bạch dành cho Founder, Quỹ đầu tư và Nhà nghiên cứu hệ sinh thái.",
    en: "Verified, citable venture intelligence and ecosystem benchmarks built for founders, LPs, and researchers.",
  },
  directoryCtaTitle: { vi: "Tìm đúng quỹ chỉ với một cú nhấp.", en: "Find the right fund in one click." },
  directoryCtaBody: {
    vi: "Lọc theo giai đoạn, lĩnh vực và trụ sở. Mở bất kỳ quỹ nào để xem toàn bộ luận điểm, danh mục tiêu biểu và liên kết nộp hồ sơ trực tiếp.",
    en: "Filter by stage, sector and HQ. Expand any fund for its full thesis, notable portfolio and a direct deck-submission link.",
  },
  exploreDirectory: { vi: "Khám phá Danh bạ Quỹ", en: "Explore VC Directory" },
  viewAllOrganizations: {
    vi: "Xem toàn bộ {total} tổ chức hệ sinh thái →",
    en: "View all {total} ecosystem organizations →",
  },
  directoryPreviewNote: {
    vi: "Bảng xem trước 8 tổ chức tiêu biểu — bộ lọc đầy đủ có tại trang Danh bạ.",
    en: "Preview of 8 representative organizations — full filtering lives on the Directory page.",
  },

  // Insights list / memo meta
  readMemo: { vi: "Đọc memo", en: "Read memo" },
  noMemosCategory: {
    vi: "Chưa có memo nào trong chuyên đề này.",
    en: "No memos in this category yet.",
  },
  coreResearch: { vi: "Nghiên cứu Cốt lõi", en: "Core Research" },
  latestSignals: { vi: "Tín hiệu Mới nhất & Bài học Thất bại", en: "Latest Signals & Post-Mortems" },
  allLabel: { vi: "Tất cả / All", en: "All" },
} as const;

export type UiCopyKey = keyof typeof UI_COPY;

export function t(key: UiCopyKey, lang: UiLang): string {
  return UI_COPY[key][lang];
}

// Memo metadata line — "8 phút đọc · Cập nhật 13/12/2026" vs
// "8 min read · Updated 2026-12-13". readingTime keeps only its numeric part.
export function formatMeta(readingTime: string, lastUpdated: string, lang: UiLang): string {
  const minutes = readingTime.replace(/\D+/g, "");
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(lastUpdated);
  if (lang === "vi") {
    const date = m ? `${m[3]}/${m[2]}/${m[1]}` : lastUpdated;
    return `${minutes} phút đọc · Cập nhật ${date}`;
  }
  return `${minutes} min read · Updated ${lastUpdated}`;
}