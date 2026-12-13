export const SITE_CONFIG = {
  name: "Mekong Arc",
  brandSuffix: "Venture Intelligence",
  taglineEn: "Where founders and venture capital converge.",
  taglineVi: "Điểm giao thoa giữa nhà sáng lập và vốn đầu tư mạo hiểm.",
  description:
    "Canonical bilingual (VI/EN) research & data hub for Vietnam and Southeast Asia venture capital — proof-of-work investment memos, verified market intelligence, and a zero-friction VC directory.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mekong-arc.vercel.app",
  substackUrl: "https://mekongarc.substack.com",
  linkedinUrl: "https://www.linkedin.com/company/mekong-arc",
  email: "hello@mekongarc.vc",
  aiCrawlers: [
    "OAI-SearchBot",
    "OAI-Overdrive",
    "PerplexityBot",
    "Google-Extended",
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