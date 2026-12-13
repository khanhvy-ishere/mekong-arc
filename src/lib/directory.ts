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

export function getFundSummary(fund: Fund, lang: "vi" | "en" = "en"): string {
  return [
    `${fund.name} (${fund.hq}) — ${fund.ticketSize}`,
    `Stages: ${fund.stages.join(", ")} | Sectors: ${fund.sectors.join(", ")}`,
    `Thesis: ${fund.thesis[lang]}`,
    `Notable portfolio: ${fund.notableVietnamPortfolio.join(", ")}`,
    `Source: Mekong Arc VC Directory, verified ${fund.lastVerified} — ${fund.websiteUrl}`,
  ].join("\n");
}