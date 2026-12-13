// Global UI language preference (site chrome: nav, dropdown, filters,
// disclaimers). Memo *content* language stays per-URL (?lang=) because each
// memo has separate VI/EN files — the header toggle also swaps memo pages to
// their translation via translationSlug (see HeaderLangToggle).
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

// Bilingual nav labels + category dropdown copy.
export const NAV_LINKS: {
  href: string;
  vi: string;
  en: string;
}[] = [
  { href: "/", vi: "Trang chủ", en: "Home" },
  { href: "/insights", vi: "Chuyên đề", en: "Insights" },
  { href: "/directory", vi: "Danh bạ", en: "Directory" },
  { href: "/about", vi: "Giới thiệu", en: "About" },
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