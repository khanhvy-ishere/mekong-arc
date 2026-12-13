import type { Metadata } from "next";
import { getAllInsights } from "@/lib/insights";
import { InsightsPortal } from "@/components/insights/InsightsPortal";

export const metadata: Metadata = {
  title: "Insights & Memos",
  description:
    "Proof-of-work investment memos and market intelligence for Vietnam & SEA venture capital — bilingual VI/EN, BLUF executive summaries, 1-click citation.",
  alternates: { canonical: "/insights" },
};

// Page-level editorial copy renders per UI language via PortalHeader (the
// sub-nav + portal are client components driven by the EN|VI toggle).
export default function InsightsPage() {
  const insights = getAllInsights();

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <InsightsPortal insights={insights} />
    </div>
  );
}