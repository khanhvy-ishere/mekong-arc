import type { Metadata } from "next";
import { getOrgTypeCounts } from "@/lib/directory";

export const metadata: Metadata = {
  title: "Methodology & Data Sources — Mekong Arc Venture Intelligence",
  description:
    "How Mekong Arc verifies VC fund data through 3-source triangulation (VPCA/NIC/BCG reports, Tracxn, DealStreetAsia/Kickstart), with 6-12 month data lag explanation and sector-vs-TAM disclaimer.",
  keywords: [
    "VC data methodology",
    "Vietnam venture capital verification",
    "SEA funding data sources",
    "VC fund benchmark",
  ],
  alternates: { canonical: "/methodology" },
};

const BENCHMARK_SOURCES = [
  {
    name: "VPCA / NIC / BCG Reports",
    type: "Government & Consulting",
    coverage: "Vietnam primary market",
    updateFrequency: "Quarterly",
    strength:
      "Official licensing data, regulatory filings, government-backed surveys",
    limitation: "6-12 month lag for published reports",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    name: "Tracxn",
    type: "VC Database",
    coverage: "Global + SEA emerging markets",
    updateFrequency: "Real-time (crowdsourced + automated)",
    strength:
      "Largest private VC/PE database, deal tracking, founder profiles",
    limitation:
      "Deal values often undisclosed or estimated; verification varies",
    badge: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    name: "DealStreetAsia / Kickstart",
    type: "Regional Media + CVC",
    coverage: "Southeast Asia (20+ countries)",
    updateFrequency: "Continuous reporting",
    strength:
      "DealStreetAsia provides real-time news; Kickstart Ventures contributes regional CVC intelligence",
    limitation: "Vietnam-specific coverage less comprehensive than regional",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
  },
];

export default function MethodologyPage() {
  const counts = getOrgTypeCounts();
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mb-10">
        <h1 className="font-display text-4xl font-bold leading-tight text-midnight sm:text-5xl">
          Methodology & Data Verification
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          How Mekong Arc verifies {counts.total} VC funds, accelerators, and ecosystem
          organizations across Vietnam and Southeast Asia through 3-source
          triangulation and direct field validation.
        </p>
      </header>

      {/* 3-Source Benchmark Table */}
      <section className="mb-12">
        <h2 className="mb-4 font-display text-2xl font-bold text-midnight">
          3-Source Triangulation Framework
        </h2>
        <p className="mb-6 text-slate-600">
          Every fund profile is cross-validated against at least 2 independent
          sources. We prioritize official filings, then supplement with VC
          databases and regional reporting.
        </p>

        <div className="overflow-x-auto rounded-lg border border-divider">
          <table className="min-w-full divide-y divide-divider">
            <thead className="bg-offwhite">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                  Source
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                  Coverage
                </th>
                <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-600">
                  Frequency
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-divider bg-canvas">
              {BENCHMARK_SOURCES.map((source) => (
                <tr key={source.name} className="hover:bg-offwhite">
                  <td className="px-4 py-4">
                    <div className="font-semibold text-midnight">
                      {source.name}
                    </div>
                    <span
                      className={`mt-1 inline-flex rounded-full border px-2 py-0.5 text-[0.6rem] font-bold ${source.badge}`}
                    >
                      {source.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {source.coverage}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {source.updateFrequency}
                  </td>
                  <td className="px-4 py-4">
                    <div className="space-y-1">
                      <div className="text-xs">
                        <span className="font-semibold text-green-700">
                          + Strength:
                        </span>{" "}
                        <span className="text-slate-600">{source.strength}</span>
                      </div>
                      <div className="text-xs">
                        <span className="font-semibold text-amber-700">
                          − Limitation:
                        </span>{" "}
                        <span className="text-slate-600">
                          {source.limitation}
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Data Lag Explanation */}
      <section className="mb-12 rounded-lg border border-amber-200 bg-amber-50 p-6">
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-amber-900">
          <span className="text-2xl">⏱️</span>
          6-12 Month Data Lag Reality
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-amber-800">
          <p>
            <strong>Why published data lags:</strong> VC funds typically close a
            deal in Month 0, publicly announce in Month 1-2, but official
            reports (VPCA, BCG, NIC) only publish quarterly or annual
            summaries 3-6 months later. Tracxn updates faster but still relies
            on manual verification for undisclosed deal values.
          </p>
          <p>
            <strong>How Mekong Arc mitigates:</strong> For critical updates
            (fund size changes, new funds, closures), we contact fund
            representatives directly via email or LinkedIn. This direct
            verification supplements public sources and reduces lag to 1-3
            months for high-priority changes.
          </p>
          <p>
            <strong>What this means for founders:</strong> A fund listed as
            &quot;$5M-$20M ticket size&quot; in our directory may have evolved in
            the past 6 months. Always verify via the direct outreach methods
            shown in each fund profile before finalizing your fundraising
            strategy.
          </p>
        </div>
      </section>

      {/* Sector VC vs TAM Disclaimer */}
      <section className="mb-12 rounded-lg border border-red-200 bg-red-50 p-6">
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl font-bold text-crimson">
          <span className="text-2xl">⚠️</span>
          Sector VC Totals ≠ TAM
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-red-900">
          <p>
            <strong>The trap:</strong> Press releases often state &quot;Vietnam
            fintech raised $X billion&quot; or &quot;SEA healthtech VC reached
            $Y million.&quot; These numbers represent{" "}
            <em>actual disclosed deals</em>, not Total Addressable Market (TAM)
            or investment potential.
          </p>
          <p>
            <strong>Why they differ:</strong>
          </p>
          <ul className="ml-5 list-disc space-y-2">
            <li>
              <strong>Undisclosed deals:</strong> 40-60% of early-stage VC deals
              never disclose values (especially Pre-Seed and Seed rounds in
              Vietnam).
            </li>
            <li>
              <strong>PE vs. VC confusion:</strong> Some reports lump
              Private Equity growth rounds (e.g., Pharmacity $50M) with early-stage
              venture capital.
            </li>
            <li>
              <strong>Single mega-deals:</strong> One large transaction (DayOne $4.5B
              Series C) can skew sector totals by 60%+ in a given quarter.
            </li>
          </ul>
          <p>
            <strong>Mekong Arc approach:</strong> We report{" "}
            <em>fund-level capacity</em> (ticket size, stage focus) rather than
            sector funding totals. Use our directory to identify funds that match
            your stage and sector — not to gauge market size.
          </p>
        </div>
      </section>

      {/* Verification Process */}
      <section className="mb-12">
        <h2 className="mb-4 font-display text-2xl font-bold text-midnight">
          Our 5-Step Verification Process
        </h2>
        <ol className="space-y-4">
          {[
            {
              step: 1,
              title: "Public Source Aggregation",
              desc: "Pull fund data from VPCA filings, Tracxn profiles, DealStreetAsia news, and fund websites.",
            },
            {
              step: 2,
              title: "3-Source Cross-Validation",
              desc: "Require at least 2 independent sources to confirm ticket size, stage focus, and contact methods.",
            },
            {
              step: 3,
              title: "Direct Field Verification",
              desc: "For high-priority funds (>$10M AUM, active deployment), email or LinkedIn contact with fund representatives.",
            },
            {
              step: 4,
              title: "Data Lag Adjustment",
              desc: "Flag any field older than 6 months; prioritize updates for funds with recent portfolio announcements.",
            },
            {
              step: 5,
              title: "Community Corrections",
              desc: "Accept founder-submitted corrections via our 'Suggest Update' button; re-verify before applying changes.",
            },
          ].map((item) => (
            <li key={item.step} className="flex gap-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-crimson text-sm font-bold text-white">
                {item.step}
              </div>
              <div>
                <h3 className="font-semibold text-midnight">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Data Quality Commitment */}
      <section className="mb-12 rounded-lg border border-divider bg-offwhite p-6">
        <h2 className="mb-3 font-display text-xl font-bold text-midnight">
          📊 Data Quality Commitment
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <div className="text-2xl font-bold text-crimson">{counts.total}</div>
            <div className="mt-1 text-sm font-semibold text-slate-600">
              Funds & Organizations
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Vietnam + SEA regional funds, incubators, ecosystem support
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-crimson">
              Dec 2026
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-600">
              Last Verified
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Quarterly re-verification cycle for active funds
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-crimson">
              Open Corrections
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-600">
              Community-Driven
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Use &quot;Suggest Update&quot; button in any fund profile
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-lg border border-royal/25 bg-royal/5 p-6 text-center">
        <h3 className="mb-2 font-display text-xl font-bold text-midnight">
          Found Incorrect Data?
        </h3>
        <p className="mb-4 text-sm text-slate-600">
          Help us keep the Mekong Arc directory accurate. Submit corrections directly from any fund profile page.
        </p>
        <a
          href="/directory"
          className="inline-flex items-center gap-2 rounded-lg bg-crimson px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#9d0017]"
        >
          Browse Directory & Submit Corrections →
        </a>
      </section>

      {/* Footer Note */}
      <footer className="mt-12 border-t border-divider pt-6 text-center text-xs text-slate-500">
        <p>
          Mekong Arc Venture Intelligence · Last updated{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </p>
        <p className="mt-2">
          Data sources: VPCA, NIC, BCG, Tracxn, DealStreetAsia, Kickstart
          Ventures, direct field verification
        </p>
      </footer>
    </div>
  );
}