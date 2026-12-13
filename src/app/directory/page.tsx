import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { directoryData, getAllFunds, getOrgTypeCounts } from "@/lib/directory";
import { QuickFundFilter } from "@/components/QuickFundFilter";
import { DirectoryFaqBlock, DIRECTORY_FAQS } from "@/components/DirectoryFaqBlock";
import { DataDisclaimer } from "@/components/DataDisclaimer";
import { faqJsonLd } from "@/components/FaqBlock";

export const metadata: Metadata = {
  title: "VC Directory — Vietnam & SEA",
  description:
    "Filterable directory of 30 Vietnam & Southeast Asia ecosystem organizations — 20 VC funds, 8 incubators & accelerators, 2 ecosystem support — with stage, ticket size, sector, organization type, thesis and submission links. Verified 2026-12-13.",
  alternates: { canonical: "/directory" },
};

function datasetJsonLd() {
  const funds = getAllFunds();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dataset",
        name: directoryData.metadata.datasetName,
        description: `${directoryData.metadata.methodology}. ${directoryData.metadata.totalFunds} active Vietnam & SEA ecosystem organizations (20 VC funds, 8 incubators & accelerators, 2 ecosystem support) verified ${directoryData.metadata.lastVerified}.`,
        url: `${SITE_CONFIG.url}/directory`,
        license: `${SITE_CONFIG.url}/about`,
        creator: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        dateModified: directoryData.metadata.lastVerified,
        inLanguage: ["vi-VN", "en"],
        variableMeasured: [
          { "@type": "PropertyValue", name: "Ticket Size", unitText: "USD" },
          { "@type": "PropertyValue", name: "Investment Stage" },
          { "@type": "PropertyValue", name: "Sector Focus" },
        ],
      },
      {
        "@type": "ItemList",
        name: "Vietnam & SEA Venture Capital Funds",
        numberOfItems: funds.length,
        itemListElement: funds.map((fund, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Organization",
            name: fund.name,
            url: fund.websiteUrl,
            address: fund.offices.map((office) => ({
              "@type": "PostalAddress",
              addressLocality: office,
            })),
            description: fund.thesis.en,
          },
        })),
      },
    ],
  };
}

export default function DirectoryPage() {
  const funds = getAllFunds();
  const taxonomy = getOrgTypeCounts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([datasetJsonLd(), faqJsonLd(DIRECTORY_FAQS)]),
        }}
      />

      <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
        Zero-Friction Data
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-midnight sm:text-4xl">
        VC Directory — Vietnam &amp; SEA
      </h1>
      <p className="num mt-3 max-w-3xl text-sm font-semibold leading-relaxed text-midnight">
        {taxonomy.total} Ecosystem Organizations:{" "}
        {taxonomy.vcFunds} VC Funds · {taxonomy.incubators} Incubators &amp;
        Accelerators · {taxonomy.ecosystemSupport} Ecosystem Support
      </p>
      <p className="mt-1.5 max-w-3xl text-sm italic leading-relaxed text-slate-500">
        {taxonomy.total} Tổ chức Hệ sinh thái: {taxonomy.vcFunds} Quỹ VC ·{" "}
        {taxonomy.incubators} Vườn ươm &amp; Chương trình Tăng tốc ·{" "}
        {taxonomy.ecosystemSupport} Tổ chức Hỗ trợ
      </p>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
        Verified ticket sizes, stages, sectors and investment theses across all
        {taxonomy.total} organizations. Click any row to expand the full
        thesis, notable portfolio and direct deck-submission link.
      </p>
      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-500">
        Classification note: some organizations are hybrid — they run
        acceleration / incubation programs <em>and</em> write cheques. These
        carry an{" "}
        <span className="font-semibold text-midnight">operating-model</span>{" "}
        annotation under their type badge (e.g. VSV Capital, VIISA, DMZ
        Vietnam, BK Fund).
      </p>

      <div className="mt-8">
        <QuickFundFilter funds={funds} />
      </div>

      <DataDisclaimer />

      <p className="mt-6 text-xs leading-relaxed text-slate-500">
        Methodology: {directoryData.metadata.methodology}. Last verified{" "}
        {directoryData.metadata.lastVerified}. Currency: USD. Cite as:{" "}
        <em>
          Mekong Arc VC Directory, verified {directoryData.metadata.lastVerified}{" "}
          — {SITE_CONFIG.url}/directory
        </em>
        .
      </p>

      <DirectoryFaqBlock />
    </div>
  );
}