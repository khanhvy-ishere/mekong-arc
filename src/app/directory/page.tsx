import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { directoryData, getAllFunds, getOrgTypeCounts } from "@/lib/directory";
import { QuickFundFilter } from "@/components/QuickFundFilter";
import { CuratedQuickPicksWrapper } from "@/components/CuratedQuickPicksWrapper";
import { DirectoryFaqBlock, DIRECTORY_FAQS } from "@/components/DirectoryFaqBlock";
import { DataDisclaimer } from "@/components/DataDisclaimer";
import { faqJsonLd } from "@/components/FaqBlock";
import { DirectoryHeader, DirectoryFootnote } from "@/components/DirectoryHeader";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { VerificationBox } from "@/components/mdx/VerificationBox";

const counts = getOrgTypeCounts();

export const metadata: Metadata = {
  title: "Vietnam VC Funds, Accelerators & Startup Support Directory",
  description:
    `${counts.total} active organizations: ${counts.vcFunds} VC funds, ${counts.incubators} incubators & accelerators, ${counts.ecosystemSupport} ecosystem support. Click any row to check ticket sizes, focus sectors, and how to reach them.`,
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
        description: `${directoryData.metadata.methodology}. ${counts.total} active Vietnam & SEA ecosystem organizations (${counts.vcFunds} VC funds, ${counts.incubators} incubators & accelerators, ${counts.ecosystemSupport} ecosystem support) verified ${directoryData.metadata.lastVerified}.`,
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

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([datasetJsonLd(), faqJsonLd(DIRECTORY_FAQS)]),
        }}
      />

      <DirectoryHeader />

      <CuratedQuickPicksWrapper />

      <div className="mt-8">
        <QuickFundFilter funds={funds} />
      </div>

      <DataDisclaimer />

      <div className="mt-8">
        <VerificationBox 
          claimTitle="Lưu ý quan trọng về Quy mô Quỹ VC vs. Tổng AUM Tập đoàn"
          groundTruth="Nhiều bài báo nhầm lẫn giữa quy mô quỹ VC thực tế và tổng tài sản quản lý (AUM) của toàn tập đoàn. Ví dụ: VinaCapital có AUM $3.8 tỷ nhưng đây là tổng tài sản qua 7 lớp tài sản (VC, PE, Bất động sản, Chứng khoán, v.v.), không phải riêng quỹ VC. Quy mô séc VC thực tế thường không công bố (Undisclosed) hoặc nhỏ hơn nhiều."
          publicClaim="VinaCapital quản lý $3.8 tỷ"
          sourceNote="Nguồn: Báo cáo thường niên VinaCapital, Tracxn, và xác minh trực tiếp từ các quỹ"
        />
      </div>

      <DirectoryFootnote />

      <NewsletterSignup id="newsletter" />

      <DirectoryFaqBlock />
    </div>
  );
}