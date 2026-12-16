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

// Canonical editorial verticals (nav + sub-nav order), plus the pseudo-tab
// "Curated Sources" which renders the source hub instead of memos.
export const INSIGHT_TABS: {
  value: string;
  vi: string;
  en: string;
}[] = [
  { value: "All", vi: "Tất cả", en: "All" },
  { value: "Investment Thesis", vi: "Luận điểm Đầu tư", en: "Investment Thesis" },
  { value: "Market Map", vi: "Bản đồ Thị trường", en: "Market Map" },
  { value: "Weekly Signal", vi: "Tín hiệu Tuần", en: "Weekly Signal" },
  { value: "Post-Mortem", vi: "Bảo tàng Thất bại", en: "Post-Mortem" },
  { value: "Builder Radar", vi: "Builder Radar — Đội ngũ Tiềm năng", en: "Builder Radar — Early Teams" },
  { value: "Curated Sources", vi: "Nguồn Tham chiếu", en: "Curated Sources" },
];

// Category label lookup for bilingual chrome (falls back to the raw string).
export function categoryLabel(category: string, lang: UiLang): string {
  const hit = INSIGHT_TABS.find((tab) => tab.value === category);
  return hit ? (lang === "vi" ? hit.vi : hit.en) : category;
}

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
  {
    category: "Builder Radar",
    vi: "Builder Radar — Đội ngũ Tiềm năng",
    en: "Builder Radar — Early Teams",
    descVi: "Giới thiệu các đội ngũ kỹ thuật tiềm năng trước vòng gọi vốn chính thức.",
    descEn: "Spotlight on high-potential engineering teams ahead of official fundraise.",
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
    vi: "Các quỹ đang thực sự ký tấm séc tại Việt Nam & Đông Nam Á",
    en: "Funds actually signing checks across Vietnam & SEA",
  },
  groupIncubators: { vi: "Vườn ươm & Chương trình Tăng tốc", en: "Incubators & Accelerators" },
  groupIncubatorsHint: {
    vi: "Chương trình cho founder giai đoạn sớm — tài trợ, cohort, pilot",
    en: "Early-stage programs — grants, cohorts, pilots",
  },
  groupEcosystem: { vi: "Hỗ trợ Hệ sinh thái", en: "Ecosystem Support" },
  groupEcosystemHint: {
    vi: "Chương trình phi lợi nhuận & hợp tác công tư giúp startup sẵn sàng gọi vốn",
    en: "Non-profit & public-private programs that get startups funding-ready",
  },

  // Directory page
  directoryTitle: {
    vi: "Danh bạ Quỹ VC, Vườn ươm & Tổ chức Hỗ trợ tại Việt Nam",
    en: "Vietnam VC Funds, Accelerators & Startup Support Directory",
  },
  directoryKicker: { vi: "Dữ liệu thực, không PR", en: "Real data, no PR spin" },
  directorySubtitle: {
    vi: "Gồm {vc} Quỹ VC · {inc} Vườn ươm & Chương trình Tăng tốc · {eco} Tổ chức Hỗ trợ. Bấm vào từng đơn vị để xem quy mô tấm séc, khẩu vị ngành và cách nộp hồ sơ.",
    en: "{total} active organizations: {vc} VC Funds · {inc} Incubators & Accelerators · {eco} Ecosystem Support. Click any row to check ticket sizes, focus sectors, and how to reach them.",
  },
  directoryBody: {
    vi: "Tất cả {total} đơn vị đều có quy mô tấm séc, giai đoạn, ngành ưu tiên và luận điểm đầu tư đã kiểm chứng. Bấm vào từng dòng để xem chi tiết và link nộp hồ sơ trực tiếp.",
    en: "All {total} organizations list verified ticket sizes, stages, focus sectors and theses. Click any row to see the full picture and the direct submission link.",
  },
  directoryHybridNote: {
    vi: "Lưu ý cách phân loại: một số đơn vị làm cả hai — vừa chạy chương trình tăng tốc / ươm tạo, vừa tự bỏ vốn. Những đơn vị này có ghi chú mô hình vận hành ngay dưới nhãn loại hình (ví dụ VSV Capital, VIISA, DMZ Vietnam, BK Fund).",
    en: "Classification note: some organizations do both — run an acceleration / incubation program and write cheques. These carry an operating-model note under their type badge (e.g. VSV Capital, VIISA, DMZ Vietnam, BK Fund).",
  },

  // About / methodology — why we exist (Failory voice)
  aboutKicker: { vi: "Giới thiệu", en: "About" },
  aboutTitle: {
    vi: "Vì sao có Mekong Arc",
    en: "Why Mekong Arc Exists",
  },
  aboutStory: {
    vi: "Nhiều founder mất hàng tháng trời gửi deck cho những quỹ không hợp khẩu vị, còn nhà đầu tư khu vực lại thiếu góc nhìn thực địa tại Việt Nam. Chúng tôi hệ thống hóa dữ liệu công khai, phỏng vấn người trong cuộc và ghi lại các bài học thất bại để cả hai phía ra quyết định chuẩn xác hơn.",
    en: "Founders waste months pitching the wrong funds, and regional investors struggle to separate PR hype from ground reality in Vietnam. We organize public deal data, interview operators, and document startup failures so both sides make sharper decisions.",
  },
  aboutMethodTitle: {
    vi: "Cách chúng tôi kiểm chứng mọi con số",
    en: "How We Verify Every Number",
  },
  aboutMethodIntro: {
    vi: "Mọi khẳng định trong memo đều gắn đúng một trong bốn nhãn dưới đây. Nhờ vậy bạn biết ngay đâu là dữ liệu đã kiểm chứng, đâu là quan sát thực địa, đâu là mô hình tính toán và đâu là lời cược có kiểm soát.",
    en: "Every claim in every memo carries exactly one of the four labels below. You instantly know what is verified, what is observed on the ground, what is modelled, and what is a bet.",
  },
  layerFactBody: {
    vi: "Mọi khẳng định truy về nguồn công khai tier 1–3 kèm ghi rõ nguồn và thời điểm: công bố quỹ, hồ sơ danh mục, đăng ký cơ quan chức năng. Không có con số nào vào memo mà thiếu nguồn.",
    en: "Every claim traces to a Tier 1–3 public source with attribution and timestamp: fund disclosures, portfolio filings, regulatory registries. No number enters a memo without provenance.",
  },
  layerObservationTitle: { vi: "Quan sát Thực địa", en: "Ground Observations" },
  layerObservationBody: {
    vi: "Mô hình dòng vốn quan sát được từ người vận hành và founder tại Việt Nam / Đông Nam Á — luôn ghi rõ là quan sát, không bao giờ trình bày như sự thật đã chốt.",
    en: "Deal-flow patterns seen across operators and founders in Vietnam / SEA — labelled as observation, never presented as settled fact.",
  },
  layerAnalysisTitle: { vi: "Tính toán Có mở", en: "Open Calculations" },
  layerAnalysisBody: {
    vi: "Tính quy mô thị trường từ dưới lên và mô hình đơn vị kinh tế. Mọi giả định đều hiển thị, số liệu tái tạo được từ nguồn đã trích dẫn.",
    en: "Bottom-up market sizing and unit-economics modelling. Assumptions are shown, and every figure is reproducible from cited inputs.",
  },
  layerHypothesisTitle: { vi: "Luận điểm Có thể Sai", en: "Falsifiable Theses" },
  layerHypothesisBody: {
    vi: "Mọi luận điểm hướng tương lai đều đi kèm kịch bản xấu nhất — điều gì phải đúng thì chúng tôi mới sai. Giả định nào cũng kiểm chứng được và có ngày.",
    en: "Forward-looking theses ship with an explicit worst case — what would have to be true for us to be wrong. Every hypothesis is falsifiable and dated.",
  },
  layerFactTitle: { vi: "Dữ liệu Gốc Đã Kiểm chứng", en: "Verified Primary Data" },
  aboutTechTitle: {
    vi: "Cách Mekong Arc được xây",
    en: "How Mekong Arc Is Built",
  },
  aboutTechBody: {
    vi: "Trang web chạy tĩnh — tải nhanh, không cơ sở dữ liệu, không gì có thể sập. Mọi bảng dữ liệu là HTML chuẩn và mỗi trang có dữ liệu cấu trúc để máy đọc và công cụ tìm hiểu đúng nội dung. Bản tóm tắt Markdown toàn trang có tại /llms.txt. Mọi memo và thẻ quỹ có nút trích dẫn 1 nút — sao chép nguyên chuỗi nguồn, không phải gõ lại.",
    en: "The site is static — instant loads, no database, nothing to break. Every data table is semantic HTML and every page carries structured data so machines read it correctly. A clean Markdown summary of everything lives at /llms.txt. Every memo and fund card has a 1-click citation — copy the exact attribution string instead of retyping it.",
  },
  aboutConnectTitle: { vi: "Liên hệ & Nộp hồ sơ", en: "Connect & Submit" },
  aboutConnectBody: {
    vi: "Founder: nộp deck qua link trên từng trang quỹ trong ",
    en: "Founders: submit decks through each fund’s page in the ",
  },
  aboutConnectLink: { vi: "Danh bạ Quỹ", en: "VC Directory" },
  aboutConnectBody2: { vi: ". Nhà nghiên cứu và nhà đầu tư: email ", en: ". Researchers and LPs: email " },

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

  // Homepage — Failory voice: direct, concrete, zero fluff.
  heroEyebrow: {
    vi: "DỮ LIỆU ĐẦU TƯ & KHỞI NGHIỆP VIỆT NAM – ĐNÁ",
    en: "VIETNAM & SEA VENTURE INTELLIGENCE",
  },
  heroHeadline: {
    vi: "Dữ liệu gọi vốn thực tế, bài học thất bại và danh bạ quỹ đang rót vốn tại Việt Nam.",
    en: "Real venture data, startup post-mortems, and the VCs actually writing checks in Vietnam.",
  },
  heroSubheadline: {
    vi: "Không tô hồng truyền thông. Tra cứu nhanh khẩu vị của các quỹ VC & vườn ươm đã xác minh, mổ xẻ lý do startup gãy đổ và đọc bản tin 5 phút mỗi tuần về dòng vốn mới.",
    en: "No fluff or PR spin. Browse our verified funds and incubators, dissect why early-stage startups fail, and get a 5-minute weekly brief on where capital is moving.",
  },
  heroCtaPrimary: {
    vi: "Tra cứu Danh bạ Quỹ →",
    en: "Explore the Fund Directory →",
  },
  heroCtaSecondary: {
    vi: "Đọc Bảo tàng Thất bại",
    en: "Read Failure Post-Mortems",
  },
  newsletterTitle: {
    vi: "Nhận bản tin 5 phút mỗi tuần về dòng vốn & bài học startup Việt.",
    en: "Get the 5-minute weekly brief on Vietnam’s startup & VC market.",
  },
  subscribeButton: { vi: "Đăng ký miễn phí", en: "Subscribe Free" },
  opening: { vi: "✓ Đang mở…", en: "✓ Opening…" },
  featuredMemos: {
    vi: "Phân tích Thực chiến: Mô hình nào Sống, Mô hình nào Gãy?",
    en: "Deep Dives: What Actually Works (and What Breaks)",
  },
  featuredMemosSub: {
    vi: "Mỗi memo mở đầu bằng 3 gạch đầu dòng và số liệu chính — nắm ý cốt lõi trong 15 giây.",
    en: "Every memo opens with 3 bullets and key numbers — the core insight in 15 seconds.",
  },
  allInsightsLink: { vi: "Tất cả Chuyên đề", en: "All insights" },
  updatedPrefix: { vi: "Cập nhật", en: "Updated" },
  pillarMemosTitle: { vi: "Phân tích Không Tô hồng", en: "Analysis Without the Hype" },
  pillarMemosBody: {
    vi: "Mỗi memo có luận điểm, số liệu kiểm chứng được và cả kịch bản xấu nhất — điều gì phải đúng thì chúng tôi mới sai. Bạn đọc để ra quyết định, không để thuộc lòng.",
    en: "Every memo ships a thesis, verifiable numbers, and the worst case — what would have to be true for us to be wrong. Read it to decide, not to recite.",
  },
  pillarDirectoryTitle: { vi: "Danh bạ Rõ ràng, Khẩu vị Rõ ràng", en: "Directory Transparency, Appetites Spelled Out" },
  pillarDirectoryBody: {
    vi: "26 quỹ VC, 8 vườn ươm & chương trình tăng tốc, 2 tổ chức hỗ trợ — kèm quy mô tấm séc, giai đoạn và ngành quỹ thực sự rót vốn. Xác minh 12/2026.",
    en: "26 VC funds, 8 incubators & accelerators, 2 support organizations — with check sizes, stages and the sectors they actually fund. Verified Dec 2026.",
  },
  pillarIntelligenceTitle: {
    vi: "Số liệu Kiểm chứng, Nguồn Mở",
    en: "Verified Numbers, Open Sources",
  },
  pillarIntelligenceBody: {
    vi: "Mọi con số đều gắn nguồn công khai — NIC, BCG, VPCA, hồ sơ quỹ. Bạn trích dẫn được, đối chiếu được và sai ở đâu biết ở đó.",
    en: "Every number links to a public source — NIC, BCG, VPCA, fund filings. Cite it, cross-check it, and know exactly where we could be wrong.",
  },
  directoryCtaTitle: {
    vi: "Ngừng gửi deck cho quỹ sai khẩu vị.",
    en: "Stop pitching the wrong investors.",
  },
  directoryCtaBody: {
    vi: "Lọc theo quy mô tấm séc, giai đoạn và ngành. Bấm vào quỹ nào cũng thấy ngay khẩu vị đầu tư và link nộp hồ sơ trực tiếp.",
    en: "Filter by check size, stage and sector. Every fund card shows its appetite up front, with a direct deck-submission link.",
  },
  exploreDirectory: {
    vi: "Khám phá Danh bạ Quỹ",
    en: "Explore VC Directory",
  },
  directoryPreviewTitle: {
    vi: "Quỹ nào đang rót vốn cho Startup Việt?",
    en: "Who’s Funding Startups in Vietnam?",
  },
  directoryPreviewSub: {
    vi: "Lọc thẳng theo quy mô tấm séc, giai đoạn và ngành nghề để không gửi nhầm pitch deck.",
    en: "Filter by check size, stage, and sector so you stop pitching the wrong investors.",
  },
  viewAllOrganizations: {
    vi: "Xem toàn bộ {total} quỹ & tổ chức →",
    en: "View all {total} funds & organizations →",
  },
  directoryPreviewNote: {
    vi: "Tám tổ chức đại diện — lọc đầy đủ theo giai đoạn, ngành và trụ sở có tại trang Danh bạ.",
    en: "Eight representative organizations — full filtering by stage, sector and HQ lives on the Directory page.",
  },

  // Insights portal (editorial layout)
  portalKicker: { vi: "PHÂN TÍCH ĐẦU TƯ · VIỆT NAM & ĐNÁ", en: "INVESTMENT ANALYSIS · VIETNAM & SEA" },
  portalTitle: {
    vi: "Chuyên đề & Phân tích Đầu tư",
    en: "Insights & Investment Analysis",
  },
  portalIntro: {
    vi: "Mỗi memo mở đầu bằng 3 gạch đầu dòng và số liệu chính — bạn nắm ý cốt lõi trong 15 giây, đọc tiếp nếu muốn đào sâu. Số liệu đều gắn nguồn công khai.",
    en: "Every memo opens with 3 bullets and key numbers — you get the core insight in 15 seconds, then read on if you want depth. Every figure links to a public source.",
  },
  leadStoryLabel: { vi: "Bài Phân tích Tiêu điểm", en: "Lead Story" },
  wireTitle: { vi: "Điểm tin & Tín hiệu mới", en: "Latest Wire & Signals" },
  sectionThesis: { vi: "Luận điểm Đầu tư & Bản đồ Thị trường", en: "Investment Thesis & Market Map" },
  sectionWeekly: { vi: "Tín hiệu Tuần", en: "Weekly Signal" },
  sectionPostMortem: { vi: "Bảo tàng Thất bại", en: "Post-Mortem" },
  viewAll: { vi: "Xem tất cả →", en: "View all →" },
  sourcesPanelTitle: { vi: "Hệ thống Nguồn Tin Chính thống & Khu vực", en: "Curated News Sources Hub" },
  sourcesPanelIntro: {
    vi: "Hệ thống nguồn tham chiếu 3 tầng mà mọi memo của Mekong Arc dựa vào — mở trực tiếp từng nguồn để đối chứng.",
    en: "The three-tier reference system behind every Mekong Arc memo — open any source to cross-check.",
  },
  usagePrinciplesTitle: { vi: "Nguyên tắc sử dụng nguồn của Mekong Arc", en: "Mekong Arc Source Usage Principles" },
  usagePrinciplesBody: {
    vi: "Ưu tiên nguồn Nhà nước (Báo Chính phủ, Bộ KH&CN, NIC) cho số liệu vĩ mô và chính sách; kết hợp báo kinh tế trong nước (VIR, VnExpress) với nguồn khu vực (KrASIA, BackScoop) khi đối chiếu thương vụ và xu hướng thị trường.",
    en: "State sources (Government newspaper, MOST, NIC) lead on macro figures and policy; domestic business press (VIR, VnExpress) is cross-checked against regional outlets (KrASIA, BackScoop) for deals and market trends.",
  },
  openSource: { vi: "Mở nguồn", en: "Open source" },
  sourcesCountLabel: { vi: "Nguồn tham chiếu", en: "Curated sources" },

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
// "8 phút đọc" / "8 min read" — numeric part of readingTime, language-aware.
export function readingMinutes(readingTime: string, lang: UiLang): string {
  const minutes = readingTime.replace(/\D+/g, "");
  return lang === "vi" ? `${minutes} phút đọc` : `${minutes} min read`;
}

export function formatMeta(readingTime: string, lastUpdated: string, lang: UiLang): string {
  const minutes = readingTime.replace(/\D+/g, "");
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(lastUpdated);
  if (lang === "vi") {
    const date = m ? `${m[3]}/${m[2]}/${m[1]}` : lastUpdated;
    return `${minutes} phút đọc · Cập nhật ${date}`;
  }
  return `${minutes} min read · Updated ${lastUpdated}`;
}