export const SITE_CONFIG = {
  name: "Mekong Arc",
  brandSuffix: "Venture Intelligence",
  taglineEn:
    "Real venture data, startup post-mortems, and the VCs actually writing checks in Vietnam.",
  taglineVi:
    "Dữ liệu gọi vốn thực tế, bài học thất bại và danh bạ quỹ đang rót vốn tại Việt Nam.",
  description:
    "Real venture data, startup post-mortems, and the VCs actually writing checks in Vietnam — 36 verified funds, incubators & support orgs, bilingual VI/EN, every number sourced.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mekong-arc-web.vercel.app",
  substackUrl: process.env.NEXT_PUBLIC_SUBSTACK_URL || "",
  linkedinUrl: "",
  email: "hello@mekongarc.vc",
  contactEmail: "khanhvyng.forwork@gmail.com",
  authorName: "Khánh Vy",
  authorRole: {
    vi: "Nghiên cứu & Thẩm định Dữ liệu · Mekong Arc",
    en: "Research & Deal Intelligence · Mekong Arc",
  },
  aiCrawlers: [
    "Googlebot",
    "Google-Extended",
    "GPTBot",
    "OAI-SearchBot",
    "PerplexityBot",
    "ClaudeBot",
  ],
} as const;

export const STAGES = [
  "Pre-Seed",
  "Seed",
  "Series A",
  "Series B+",
] as const;

export const SECTORS = [
  "AI / DeepTech",
  "B2B SaaS",
  "Fintech",
  "Consumer",
  "Agnostic",
] as const;

export const HQ_LOCATIONS = ["Vietnam", "Singapore", "SEA Regional"] as const;

export const ORG_TYPES = [
  "VC Fund",
  "Incubator / Accelerator",
  "Ecosystem Support Fund",
] as const;