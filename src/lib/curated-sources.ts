// Canonical tier-1/2/3 source registry for the Curated Sources hub.
// Group 1 = state/policy primary sources, Group 2 = domestic business &
// tech press, Group 3 = regional/global VC press & data providers.
export interface SourceEntry {
  name: string;
  url: string;
  vi: string;
  en: string;
}

export interface SourceGroup {
  vi: string;
  en: string;
  sources: SourceEntry[];
}

export const CURATED_SOURCE_GROUPS: SourceGroup[] = [
  {
    vi: "Nguồn Chính thống Trong nước (Cơ quan Nhà nước & Chính sách)",
    en: "Official Domestic Sources (Government & Policy)",
    sources: [
      {
        name: "Báo Điện tử Chính phủ",
        url: "https://baochinhphu.vn",
        vi: "Dòng vốn, chính sách tài chính và đầu tư vĩ mô.",
        en: "Capital flows, financial policy and macro investment news.",
      },
      {
        name: "Bộ Khoa học và Công nghệ",
        url: "https://most.gov.vn",
        vi: "Hệ sinh thái khởi nghiệp, quỹ đầu tư và Techfest.",
        en: "Startup ecosystem, investment funds and Techfest.",
      },
      {
        name: "Trung tâm Đổi mới sáng tạo Quốc gia (NIC) & via.gov.vn",
        url: "https://nic.gov.vn",
        vi: "Diễn đàn huy động vốn và công nghệ chiến lược.",
        en: "Fundraising forums and strategic technology programs.",
      },
      {
        name: "Báo Tài chính – Đầu tư (Tin nhanh Chứng khoán)",
        url: "https://tinnhanhchungkhoan.vn",
        vi: "Chuyên mục quỹ đầu tư mạo hiểm và dòng vốn tư nhân.",
        en: "Venture fund and private capital coverage.",
      },
    ],
  },
  {
    vi: "Báo Kinh tế & Công nghệ Uy tín Trong nước",
    en: "Trusted Domestic Business & Tech Press",
    sources: [
      {
        name: "Vietnam Investment Review (VIR)",
        url: "https://vir.com.vn",
        vi: "Chuyên sâu về VC, startup và các vòng gọi vốn tại Việt Nam.",
        en: "In-depth VC, startup and funding-round coverage in Vietnam.",
      },
      {
        name: "VnExpress International",
        url: "https://e.vnexpress.net",
        vi: "Chuyên mục Vietnam Innovation cập nhật thương vụ công nghệ.",
        en: "Vietnam Innovation section tracking tech deals.",
      },
      {
        name: "Vietnam News & Diễn đàn Doanh nghiệp",
        url: "https://vietnamnews.vn",
        vi: "Thống kê vốn VC và kết nối đầu tư.",
        en: "VC capital statistics and investment matchmaking.",
      },
    ],
  },
  {
    vi: "Nguồn Quốc tế về VC Khu vực & Toàn cầu",
    en: "International Regional & Global VC Sources",
    sources: [
      {
        name: "KrASIA",
        url: "https://kr-asia.com",
        vi: "Chuyên mục Venture Capital khu vực Đông Nam Á và châu Á.",
        en: "Venture Capital coverage across Southeast and East Asia.",
      },
      {
        name: "BackScoop",
        url: "https://backscoop.com",
        vi: "Bản tin tổng hợp thương vụ gọi vốn và M&A khắp Đông Nam Á.",
        en: "Funding-round and M&A digest across Southeast Asia.",
      },
      {
        name: "Private Equity International",
        url: "https://privateequityinternational.com",
        vi: "Phân tích chuyên sâu quỹ VC/PE khu vực.",
        en: "In-depth regional VC/PE fund analysis.",
      },
      {
        name: "DealStreetAsia, TechCrunch (Venture) & Crunchbase News",
        url: "https://www.dealstreetasia.com",
        vi: "Dữ liệu thương vụ và dòng vốn toàn cầu.",
        en: "Global deal data and capital-flow tracking.",
      },
    ],
  },
];

export const TOTAL_CURATED_SOURCES = CURATED_SOURCE_GROUPS.reduce(
  (sum, g) => sum + g.sources.length,
  0,
);