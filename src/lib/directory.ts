import directoryJson from "@/data/vc-directory.json";

export interface FundThesis {
  vi: string;
  en: string;
}

export interface Fund {
  id: string;
  name: string;
  hq: string;
  offices: string[];
  stages: string[];
  ticketSize: string;
  checkMinUsd: number;
  checkMaxUsd: number;
  sectors: string[];
  notableVietnamPortfolio: string[];
  websiteUrl: string;
  submissionUrl: string;
  thesis: FundThesis;
  lastVerified: string;
  organizationType: "VC Fund" | "Incubator / Accelerator" | "Ecosystem Support Fund";
  /** Hybrid orgs that both run an acceleration program AND write cheques —
   *  surfaced in the directory table as an extra annotation. */
  operatingModel?: { vi: string; en: string };
  /** True when a representative from the fund/incubator has confirmed the data
   *  directly (not just public sources). */
  directVerified?: boolean;
  /** Practical note on how to approach/pitch this org (bilingual). */
  pitchApproach?: { vi: string; en: string };
  /** Activity status: actively deploying, selective, or quiet. */
  activityStatus?: "active" | "selective" | "quiet";
  /** Field verification note (bilingual), empty string = not yet filled. */
  verificationNote?: { vi: string; en: string };
  
  // NEW FIELDS — 2026 Q1 Update
  /** Minimum product stage the fund typically considers */
  productStage?: "idea-mvp" | "early-revenue" | "scaling" | "growth";
  /** Preferred outreach method for founders */
  outreachMethod?: "online-form" | "direct-email" | "warm-intro";
  /** True for quality funds that receive fewer spam decks (less crowded) */
  lessSolicited?: boolean;
}

export interface DirectoryDataset {
  metadata: {
    datasetName: string;
    source: string;
    methodology: string;
    lastVerified: string;
    totalFunds: number;
    currency: string;
  };
  funds: Fund[];
}

export const directoryData = directoryJson as unknown as DirectoryDataset;

export const getAllFunds = (): Fund[] => directoryData.funds;

// Canonical taxonomy split (20 VC Funds / 8 Incubators & Accelerators /
// 2 Ecosystem Support) — derived from the dataset, never hard-coded.
export function getOrgTypeCounts() {
  const funds = directoryData.funds;
  const count = (type: Fund["organizationType"]) =>
    funds.filter((f) => f.organizationType === type).length;
  return {
    total: funds.length,
    vcFunds: count("VC Fund"),
    incubators: count("Incubator / Accelerator"),
    ecosystemSupport: count("Ecosystem Support Fund"),
  };
}

export function getFundSummary(fund: Fund, lang: "vi" | "en" = "en"): string {
  return [
    `${fund.name} (${fund.hq}) — ${fund.ticketSize}`,
    `Stages: ${fund.stages.join(", ")} | Sectors: ${fund.sectors.join(", ")}`,
    `Thesis: ${fund.thesis[lang]}`,
    `Notable portfolio: ${fund.notableVietnamPortfolio.join(", ")}`,
    `Source: Mekong Arc VC Directory, verified ${fund.lastVerified} — ${fund.websiteUrl}`,
  ].join("\n");
}