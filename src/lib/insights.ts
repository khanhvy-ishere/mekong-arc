import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

export type InsightLanguage = "vi" | "en";

export interface InsightMeta {
  slug: string;
  language: InsightLanguage;
  translationSlug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  readingTime: string;
  lastUpdated: string;
  /** Original publication date (ISO). Required for published articles.
   *  Drafts may omit it; the build warns when missing. */
  date?: string;
  bluf: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
  draft?: boolean;
}

export interface Insight extends InsightMeta {
  body: string;
}

// The four canonical editorial verticals. Categories outside this list still
// render (badge + filter pill), they just sort last.
export const INSIGHT_CATEGORIES = [
  "Investment Thesis",
  "Market Map",
  "Weekly Signal",
  "Post-Mortem",
  "Builder Radar",
] as const;

// FAQ content is authored per memo (keyed by translationSlug + language) and
// rendered as an accordion block plus FAQPage JSON-LD for AI citation.
const INSIGHT_FAQS: Record<string, Record<string, { question: string; answer: string }[]>> = {
  vi: {
    "vietnam-seed-capital-map": [
      {
        question: "Thị trường VC Việt Nam năm 2025 có quy mô bao nhiêu?",
        answer:
          "Việt Nam ghi nhận $509M giải ngân qua 103 thương vụ với 119 nhà đầu tư hoạt động trong năm 2025 (gồm quỹ nội địa, quỹ khu vực, CVC và các nhóm giao dịch) — dòng vốn tập trung ở phân khúc $1M–$25M và không có thương vụ nào vượt $100M, giữ mặt bằng định giá giai đoạn sớm ở mức hợp lý.",
      },
      {
        question: "4 mô hình quỹ VC đặc trưng tại Việt Nam là gì?",
        answer:
          "Gồm: (1) Quỹ nội địa dẫn dắt bằng Platform hỗ trợ (Do Ventures), (2) Quỹ khu vực dùng Operating Partners (Monk's Hill, Golden Gate), (3) Quỹ chuyên biệt theo luận điểm và tác động (Touchstone, Ascend), (4) Quỹ gắn hệ sinh thái tập đoàn (ThinkZone, VinVentures).",
      },
      {
        question: "Điểm nghẽn vốn lớn nhất của startup Việt Nam hiện nay ở đâu?",
        answer:
          "Nằm ở nhịp chuyển tiếp lên Series A ($2M–$8M): quỹ nội hạn chế nguồn lực rót nối vòng, còn quỹ khu vực đòi hỏi doanh thu mở rộng ngoài Việt Nam. Startup phải chứng minh dòng tiền bền vững trong nước hoặc tín hiệu doanh thu đầu tiên ở thị trường nước ngoài.",
      },
    ],
    "ai-applications-vietnam-thesis": [
      {
        question: "Lớp ứng dụng AI (AI Application Layer) là gì và vì sao đáng chú ý tại Việt Nam?",
        answer:
          "Là các phần mềm và dịch vụ dùng mô hình nền tảng hoặc tác tử AI để giải quyết một đầu ra nghiệp vụ cụ thể cho khách hàng. Tại Việt Nam, số thương vụ AI tăng gấp ~13 lần năm 2025 (đạt $130M qua 23 deals trên tổng $509M vốn VC toàn thị trường), định vị Việt Nam ở lớp ứng dụng thay vì hạ tầng trung tâm dữ liệu tỷ đô.",
      },
      {
        question: "Ba điều kiện tiên quyết để đầu tư vào startup AI giai đoạn sớm tại Việt Nam?",
        answer:
          "Một là con đường mở rộng quy mô (vươn ra khu vực hoặc toàn cầu thay vì chỉ phụ thuộc ngân sách phần mềm nội địa). Hai là khả năng giữ lại giá trị trước các mô hình nền tảng và bộ phần mềm lớn. Ba là kinh tế đơn vị bền vững khi chi phí suy luận biến động.",
      },
      {
        question: "Nguy cơ 'Thin Wrapper' là gì và cách nhận biết?",
        answer:
          "Là rủi ro công cụ AI chỉ bọc giao diện mỏng quanh API có sẵn, rất dễ bị thay thế khi các hãng lớn nâng cấp tính năng gốc. Dấu hiệu nhận biết: sản phẩm không tích hợp sâu vào dữ liệu vận hành độc quyền, có thể bị sao chép trong vài ngày, và không gắn vào quy trình nghiệp vụ hay cam kết SLA của khách hàng.",
      },
      {
        question: "Khi nào nên bác bỏ một thương vụ AI giai đoạn sớm (Falsification Triggers)?",
        answer:
          "Khi xuất hiện từ 2 dấu hiệu trở lên: không có khóa chặt quy trình (workflow lock-in); trần thị trường nội địa thấp nhưng thiếu lối ra khu vực; biên lợi nhuận gộp duy trì dưới 50% do phụ thuộc xử lý thủ công; hoặc tỷ lệ rời bỏ sau giai đoạn dùng thử (pilot churn) cao.",
      },
    ],
  },
  en: {
    "vietnam-seed-capital-map": [
      {
        question: "How large is Vietnam's venture capital market in 2025?",
        answer:
          "Vietnam recorded $509M deployed across 103 deals with 119 active investors in 2025 (domestic, regional, CVC and deal-making groups) — capital concentrated in the $1M–$25M band with zero $100M+ mega-rounds, keeping early-stage valuations disciplined.",
      },
      {
        question: "What are the four VC operating archetypes in Vietnam?",
        answer:
          "They are: (1) Local Platform-Led Funds (Do Ventures), (2) Regional Operating-Partner Funds (Monk's Hill, Golden Gate), (3) Thesis & Impact Specialists (Touchstone, Ascend), and (4) Corporate-Backed Ecosystem Funds (ThinkZone, VinVentures).",
      },
      {
        question: "Where is the sharpest capital bottleneck for Vietnamese startups?",
        answer:
          "At the Series A bridge ($2M–$8M): domestic funds lack follow-on dry powder while regional funds demand cross-border revenue traction. Founders must prove durable domestic cash flow or first international revenue signals to cross the gap.",
      },
    ],
    "ai-applications-vietnam-thesis": [
      {
        question: "What is the AI Application Layer and why does it matter for Vietnam?",
        answer:
          "It refers to software and services that use foundation models or AI agents to deliver a specific business outcome for customers. In Vietnam, AI deals grew roughly 13x in 2025 ($130M across 23 deals out of $509M total VC), positioning the country in the application layer rather than multi-billion-dollar data-center infrastructure.",
      },
      {
        question: "What are the three preconditions for investing in early-stage Vietnamese AI startups?",
        answer:
          "First, a scaling path beyond the domestic market (build-and-export rather than relying on modest local software budgets). Second, value capture against foundation-model providers and large software suites. Third, durable unit economics amid fluctuating inference costs.",
      },
      {
        question: "What is the 'Thin Wrapper' risk and how do you spot it?",
        answer:
          "It is the risk that an AI tool is just a thin interface around an existing API and gets replaced whenever major providers ship native features. Red flags: the product can be cloned in days, has no deep integration with proprietary operational data, and is not embedded in business workflows or SLA commitments.",
      },
      {
        question: "When should an early-stage AI deal be rejected (Falsification Triggers)?",
        answer:
          "When two or more signs appear: no workflow lock-in (copyable via commodity APIs in days); a low domestic market ceiling without a regional exit path; gross margin sustained below 50% due to manual human-in-the-loop operations; or high pilot churn with no conversion to core operating budgets.",
      },
    ],
  },
};

export function getInsightFaqs(slug: string, language: InsightLanguage) {
  return INSIGHT_FAQS[language]?.[slug] ?? null;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "insights");

function readMetaFile(
  slug: string,
  language: InsightLanguage,
): InsightMeta | null {
  const filePath = path.join(CONTENT_DIR, language, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data } = matter(raw);
  return {
    slug,
    language,
    translationSlug: data.translationSlug ?? slug,
    title: data.title ?? slug,
    summary: data.description ?? data.summary ?? "",
    category: data.category ?? "Research",
    tags: data.tags ?? [],
    readingTime: data.readingTime ?? "—",
    lastUpdated: data.lastUpdated ?? "",
    // Original publication date: read from frontmatter `date`. Absent on
    // older memos — consumers fall back to lastUpdated without fabricating.
    date: data.date ?? undefined,
    bluf: data.tldr ?? data.bluf ?? [],
    metrics: data.keyMetrics ?? data.metrics ?? [],
    featured: data.featured ?? false,
    draft: data.draft ?? false,
  };
}

export const getAllInsights = cache((): InsightMeta[] => {
  const viDir = path.join(CONTENT_DIR, "vi");
  if (!fs.existsSync(viDir)) return [];
  const insights = fs
    .readdirSync(viDir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readMetaFile(f.replace(/\.mdx$/, ""), "vi"))
    .filter((m): m is InsightMeta => m !== null && !m.draft);

  // Build-time metadata validation: fail when a published article lacks
  // a `date` field. All existing articles have it; this catches regressions.
  for (const insight of insights) {
    if (!insight.date) {
      throw new Error(
        `[insights] Published article "${insight.slug}" is missing required ` +
        `frontmatter field 'date'. Add 'date: "YYYY-MM-DD"' to the MDX ` +
        `frontmatter. Published articles must have an original publication date.`,
      );
    }
  }

  return insights.sort((a, b) => {
      // Canonical verticals first (in INSIGHT_CATEGORIES order), then by date.
      const rank = (cat: string) => {
        const i = INSIGHT_CATEGORIES.indexOf(cat as (typeof INSIGHT_CATEGORIES)[number]);
        return i === -1 ? INSIGHT_CATEGORIES.length : i;
      };
      if (rank(a.category) !== rank(b.category)) return rank(a.category) - rank(b.category);
      return a.lastUpdated < b.lastUpdated ? 1 : -1;
    });
});

export const getInsight = cache(
  (slug: string, language: InsightLanguage): Insight | null => {
    const filePath = path.join(CONTENT_DIR, language, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    const meta = readMetaFile(slug, language);
    if (!meta) return null;
    // Publishing safety: drafts are never served, even via direct slug URLs
    // or the other language variant (?lang=en falling back to vi, or vice
    // versa). A memo is published only when neither language variant is
    // marked draft — this keeps VI/EN draft statuses from leaking each other.
    const siblingSlug =
      language === "vi" ? data.translationSlug ?? slug : slug;
    const sibling = readMetaFile(siblingSlug, language === "vi" ? "en" : "vi");
    if (meta.draft || sibling?.draft) return null;
    return {
      ...meta,
      title: data.title ?? meta.title,
      body: content,
    };
  },
);

// Extract ## / ### headings from an MDX body for the sticky table of contents.
// The generated id mirrors the GitHub-style slug so it matches the heading
// ids rendered by next-mdx-remote (same algorithm as remark-heading-id).
export function getHeadings(body: string): { text: string; id: string; level: number }[] {
  const seen = new Map<string, number>();
  const result: { text: string; id: string; level: number }[] = [];
  for (const line of body.split("\n")) {
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const level = m[1].length;
    const text = m[2].replace(/[*_`]/g, "").trim();
    // GitHub slugger: strip markdown punctuation, lowercase, percent-encode
    // every remaining non-safe byte (so Vietnamese diacritics stay intact).
    const stripped = text
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*_~<]/g, "")
      .trim();
    let id = stripped
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .trim()
      .replace(/\s+/g, "-");
    try {
      id = encodeURI(id).replace(/%5B/g, "[").replace(/%5D/g, "]");
    } catch {
      /* keep raw id */
    }
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n > 0) id = `${id}-${n}`;
    result.push({ text, id, level });
  }
  return result;
}

export function getTranslation(
  insight: InsightMeta,
): InsightMeta | null {
  if (insight.draft) return null;
  if (insight.language === "vi") {
    const en = readMetaFile(insight.slug, "en");
    return en && !en.draft ? en : null;
  }
  const vi = readMetaFile(insight.translationSlug, "vi");
  return vi && !vi.draft ? vi : null;
}