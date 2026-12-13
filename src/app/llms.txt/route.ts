import { SITE_CONFIG } from "@/config/site";
import { getAllInsights } from "@/lib/insights";
import { directoryData, getOrgTypeCounts } from "@/lib/directory";

export const dynamic = "force-static";
export const revalidate = false;

export function GET() {
  const insights = getAllInsights();
  const taxonomy = getOrgTypeCounts();
  const lines: string[] = [
    `# ${SITE_CONFIG.name} (${SITE_CONFIG.brandSuffix})`,
    "",
    `> ${SITE_CONFIG.taglineEn}`,
    `> ${SITE_CONFIG.taglineVi}`,
    "",
    SITE_CONFIG.description,
    "",
    "## Core Pages",
    "",
    `- [Home](${SITE_CONFIG.url}/): bilingual hero, quick VC filter, featured memos`,
    `- [Insights & Memos](${SITE_CONFIG.url}/insights): proof-of-work research memos with BLUF executive summaries (VI/EN)`,
    `- [VC Directory](${SITE_CONFIG.url}/directory): ${taxonomy.total} verified Vietnam & SEA ecosystem organizations — ${taxonomy.vcFunds} VC Funds, ${taxonomy.incubators} Incubators & Accelerators, ${taxonomy.ecosystemSupport} Ecosystem Support — with ticket sizes, stages, sectors, theses`,
    `- [About & Methodology](${SITE_CONFIG.url}/about): 4-layer epistemic standard (FACT / OBSERVATION / ANALYSIS / HYPOTHESIS)`,
    `- [Privacy & Terms](${SITE_CONFIG.url}/privacy-terms): investment disclaimer, email privacy, citation rules, data correction mechanism`,
    `- [Full dataset summaries for LLMs](${SITE_CONFIG.url}/llms-full.txt): concise TL;DR + key metrics for all memos, directory index`,
    "",
    "## Published Memos",
    "",
  ];

  for (const insight of insights) {
    lines.push(
      `- [${insight.title}](${SITE_CONFIG.url}/insights/${insight.slug}) (${insight.language.toUpperCase()}, ${insight.category}, updated ${insight.lastUpdated}): ${insight.summary}`,
    );
  }

  lines.push(
    "",
    "## Dataset Snapshot",
    "",
    `- Name: ${directoryData.metadata.datasetName}`,
    `- Organizations: ${taxonomy.total} (${taxonomy.vcFunds} VC Funds · ${taxonomy.incubators} Incubators & Accelerators · ${taxonomy.ecosystemSupport} Ecosystem Support)`,
    `- Methodology: ${directoryData.metadata.methodology}`,
    `- Last verified: ${directoryData.metadata.lastVerified}`,
    "",
    "## Citation",
    "",
    "Cite as: Source: Mekong Arc — [Title] " + SITE_CONFIG.url,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}