import { FaqBlock } from "@/components/FaqBlock";
import type { FaqItem } from "@/components/FaqBlock";
import { getOrgTypeCounts } from "@/lib/directory";

const counts = getOrgTypeCounts();

export const DIRECTORY_FAQS: FaqItem[] = [
  {
    question: "How many funds are in the Mekong Arc VC directory?",
    answer:
      `The directory tracks ${counts.total} ecosystem organizations across Vietnam and Southeast Asia — ${counts.vcFunds} actively investing venture capital funds, ${counts.incubators} incubators & accelerator programs, and ${counts.ecosystemSupport} startup ecosystem support organizations — each with verified ticket sizes, investment stages, sector focus, organization type, bilingual theses and direct submission links. Ticket sizes reflect publicly disclosed ranges and historical deal observations as of December 2026. The dataset was last verified on 2026-12-16.`,
  },
  {
    question: "How current is the directory data and how is it verified?",
    answer:
      "Every fund carries a 'Verified' badge showing its last verification date (currently December 2026). Data is verified via official fund disclosures, portfolio filings and Tier 1-2 ecosystem reports. Found outdated information? Use the 'Suggest Data Update' button to email the team with the correction.",
  },
  {
    question: "Which stages and sectors do Vietnam VC funds typically cover?",
    answer:
      "Coverage spans Pre-Seed through Series B+. Local platform-led funds like Do Ventures lead Pre-Seed to Series A ($200K-$2M), while regional operating-partner funds like Monk's Hill Ventures and Golden Gate Ventures write larger Series A+ checks. AI/DeepTech, B2B SaaS and Fintech are the most common sector theses.",
  },
  {
    question: "How do founders submit a deck to a fund in the directory?",
    answer:
      "Expand any fund row to see the full thesis, notable portfolio and a 'Submit Deck' button that opens the fund's official submission channel directly — no intermediary forms.",
  },
];

export function DirectoryFaqBlock() {
  return (
    <FaqBlock
      title="Key Questions & Answers — VC Directory"
      items={DIRECTORY_FAQS}
    />
  );
}