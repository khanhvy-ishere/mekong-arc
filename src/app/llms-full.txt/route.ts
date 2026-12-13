import { SITE_CONFIG } from "@/config/site";
import { getAllInsights, getInsight } from "@/lib/insights";
import { directoryData, getOrgTypeCounts } from "@/lib/directory";

export const dynamic = "force-static";
export const revalidate = false;

export function GET() {
  const insights = getAllInsights();
  const taxonomy = getOrgTypeCounts();
  const sections: string[] = [
    `# ${SITE_CONFIG.name} — Research Summaries & Directory Index`,
    "",
    `> Citation format: Source: Mekong Arc (${SITE_CONFIG.url}/)`,
    "",
    SITE_CONFIG.description,
    "",
    "---",
    "",
    "# Part 1 — Investment Memo Summaries",
    "",
  ];

  const seenSlugs = new Set<string>();
  for (const meta of insights) {
    if (seenSlugs.has(meta.translationSlug)) continue;
    seenSlugs.add(meta.translationSlug);

    const insight = getInsight(meta.slug, "en");
    if (!insight) continue;

    sections.push(
      `## ${insight.title}`,
      "",
      `- **Category:** ${insight.category}`,
      `- **Last Updated:** ${insight.lastUpdated}`,
      `- **URL:** ${SITE_CONFIG.url}/insights/${insight.slug}`,
      "",
      "### TL;DR",
      "",
      ...insight.bluf.slice(0, 3).map((b) => `- ${b}`),
      "",
      "### Key Metrics",
      "",
      ...insight.metrics.map((m) => `- **${m.label}:** ${m.value}`),
      "",
      `Read full analysis at: ${SITE_CONFIG.url}/insights/${insight.slug}`,
      "",
      "---",
      "",
    );
  }

  sections.push(
    "# Part 2 — Epistemic Methodology",
    "",
    "Every claim on Mekong Arc is labelled with one of four layers:",
    "",
    "1. **FACT** — Verified primary data with Tier 1–3 source attribution & timestamp.",
    "2. **OBSERVATION** — Empirical market patterns observed across deals and operators.",
    "3. **ANALYSIS** — Structured synthesis, bottom-up sizing, and unit economics modeling.",
    "4. **HYPOTHESIS** — Falsifiable forward-looking thesis paired with explicit Red-Team bear cases.",
    "",
    "---",
    "",
    "# Part 3 — VC Directory Index",
    "",
    `**Scope:** ${taxonomy.total} Vietnam & SEA ecosystem organizations — ${taxonomy.vcFunds} VC Funds, ${taxonomy.incubators} Incubators & Accelerators, ${taxonomy.ecosystemSupport} Ecosystem Support.`,
    "",
    `**Methodology:** ${directoryData.metadata.methodology}`,
    "",
    `**Last verified:** ${directoryData.metadata.lastVerified} · **Currency:** ${directoryData.metadata.currency}`,
    "",
    "**Note:** Ticket sizes and sector focus are publicly disclosed ranges and historical deal observations — market benchmarks, not official current investment mandates.",
    "",
    "## Organization Index",
    "",
    "| Organization | Type | HQ | Ticket Size |",
    "| :--- | :--- | :--- | :--- |",
  );

  for (const fund of directoryData.funds) {
    sections.push(
      `| [${fund.name}](${SITE_CONFIG.url}/directory) | ${fund.organizationType} | ${fund.hq} | ${fund.ticketSize} |`,
    );
  }

  sections.push(
    "",
    `**Filter & explore full details:** ${SITE_CONFIG.url}/directory`,
    "",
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