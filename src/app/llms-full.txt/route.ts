import { SITE_CONFIG } from "@/config/site";
import { getAllInsights, getInsight } from "@/lib/insights";
import { directoryData, getOrgTypeCounts } from "@/lib/directory";

export const dynamic = "force-static";
export const revalidate = false;

export function GET() {
  const insights = getAllInsights();
  const taxonomy = getOrgTypeCounts();
  const sections: string[] = [
    `# ${SITE_CONFIG.name} — Full Content Export`,
    "",
    `> ${SITE_CONFIG.taglineEn} · ${SITE_CONFIG.taglineVi}`,
    "",
    SITE_CONFIG.description,
    "",
    "---",
    "",
    "# Part 1 — Investment Memos",
    "",
  ];

  const seenSlugs = new Set<string>();
  for (const meta of insights) {
    if (seenSlugs.has(meta.translationSlug)) continue;
    seenSlugs.add(meta.translationSlug);

    for (const lang of ["vi", "en"] as const) {
      const slug = lang === "vi" ? meta.slug : meta.translationSlug;
      const insight = getInsight(slug, lang);
      if (!insight) continue;
      sections.push(
        `## ${insight.title} (${insight.language.toUpperCase()})`,
        "",
        `- URL: ${SITE_CONFIG.url}/insights/${insight.slug}`,
        `- Category: ${insight.category} · Reading time: ${insight.readingTime} · Last updated: ${insight.lastUpdated}`,
        `- Summary: ${insight.summary}`,
        "",
        "### BLUF Executive Summary",
        "",
        ...insight.bluf.map((b) => `- ${b}`),
        "",
        "### Key Metrics",
        "",
        ...insight.metrics.map((m) => `- ${m.label}: ${m.value}`),
        "",
        "### Full Text",
        "",
        insight.body.trim(),
        "",
        "---",
        "",
      );
    }
  }

  sections.push(
    "# Part 2 — Epistemic Methodology",
    "",
    "Every claim on Mekong Arc is labelled with one of four layers:",
    "",
    "1. FACT — Verified primary data with Tier 1–3 source attribution & timestamp.",
    "2. OBSERVATION — Empirical market patterns observed across deals and operators.",
    "3. ANALYSIS — Structured synthesis, bottom-up sizing, and unit economics modeling.",
    "4. HYPOTHESIS — Falsifiable forward-looking thesis paired with explicit Red-Team bear cases.",
    "",
    "---",
    "",
    "# Part 3 — VC Directory (full dataset)",
    "",
    `Scope: ${taxonomy.total} Vietnam & SEA ecosystem organizations — ${taxonomy.vcFunds} VC Funds, ${taxonomy.incubators} Incubators & Accelerators, ${taxonomy.ecosystemSupport} Ecosystem Support organizations. Ticket sizes and sector focus are publicly disclosed ranges and historical deal observations verified as of Dec 2026 — market benchmarks, not official current investment mandates.`,
    "",
    `Dataset: ${directoryData.metadata.datasetName}`,
    `Methodology: ${directoryData.metadata.methodology}`,
    `Last verified: ${directoryData.metadata.lastVerified} · Currency: ${directoryData.metadata.currency}`,
    `Composition: ${taxonomy.total} ecosystem organizations — ${taxonomy.vcFunds} VC Funds · ${taxonomy.incubators} Incubators & Accelerators · ${taxonomy.ecosystemSupport} Ecosystem Support`,
    "",
    "## Funds",
    "",
  );

  for (const fund of directoryData.funds) {
    sections.push(
      `### ${fund.name}`,
      "",
      `- HQ: ${fund.hq} (${fund.offices.join(", ")})`,
      `- Stages: ${fund.stages.join(", ")}`,
      `- Ticket size: ${fund.ticketSize}`,
      `- Sectors: ${fund.sectors.join(", ")}`,
      `- Notable portfolio: ${fund.notableVietnamPortfolio.join(", ")}`,
      `- Website: ${fund.websiteUrl} · Submit deck: ${fund.submissionUrl}`,
      `- Thesis (VI): ${fund.thesis.vi}`,
      `- Thesis (EN): ${fund.thesis.en}`,
      `- Last verified: ${fund.lastVerified}`,
      "",
    );
  }

  sections.push(
    "---",
    "",
    `Citation: Source: Mekong Arc — [Title] ${SITE_CONFIG.url}`,
    "",
  );

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}