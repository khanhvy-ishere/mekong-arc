"use client";

import { useUiLang } from "@/lib/i18n";

interface QuickPick {
  id: string;
  titleVi: string;
  titleEn: string;
  descriptionVi: string;
  descriptionEn: string;
  filterStages: string[];
  fundIds: string[];
}

const QUICK_PICKS: QuickPick[] = [
  {
    id: "seed-leaders",
    titleVi: "Dẫn dắt vòng Seed có lịch sử tạo kỳ lân",
    titleEn: "Seed Leaders with Unicorn Track Record",
    descriptionVi: "AVV, Do Ventures — đã tạo ra nhiều kỳ lân từ vòng Seed",
    descriptionEn: "AVV, Do Ventures — proven unicorn creation from Seed stage",
    filterStages: ["Seed"],
    fundIds: ["ascend-vietnam-ventures", "do-ventures"],
  },
  {
    id: "flexible-co-invest",
    titleVi: "Linh hoạt đồng đầu tư / Ít bị rải Deck",
    titleEn: "Flexible Co-Invest / Less Solicited",
    descriptionVi: "Ansible Ventures, Reazon Capital — quỹ chất lượng ít nhận spam",
    descriptionEn: "Ansible Ventures, Reazon Capital — quality funds with fewer spam decks",
    filterStages: ["Pre-Seed", "Seed"],
    fundIds: ["ansible-ventures", "reazon-capital"],
  },
  {
    id: "early-revenue",
    titleVi: "Có doanh thu sớm tìm vốn $50K–$1M",
    titleEn: "Early Revenue Seeking $50K–$1M",
    descriptionVi: "NEXEA, CyberAgent Capital — yêu cầu doanh thu thực tế",
    descriptionEn: "NEXEA, CyberAgent Capital — require real revenue traction",
    filterStages: ["Seed", "Series A"],
    fundIds: ["nexea", "cyberagent-capital"],
  },
  {
    id: "series-a-expansion",
    titleVi: "Series A+ & Mở rộng Đông Nam Á",
    titleEn: "Series A+ & SEA Expansion",
    descriptionVi: "VinaCapital, Openspace, Monk's Hill, Insignia — hỗ trợ mở rộng khu vực",
    descriptionEn: "VinaCapital, Openspace, Monk's Hill, Insignia — regional expansion support",
    filterStages: ["Series A", "Series B+"],
    fundIds: ["vinacapital-ventures", "openspace-ventures", "monks-hill-ventures"],
  },
];

export function CuratedQuickPicks({
  onSelect,
}: {
  onSelect: (fundIds: string[]) => void;
}) {
  const lang = useUiLang();

  return (
    <section className="mb-8">
      <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
        {lang === "vi" ? "Gợi ý Nhanh theo Nhu cầu Founder" : "Quick Picks by Founder Need"}
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK_PICKS.map((pick) => (
          <button
            key={pick.id}
            type="button"
            onClick={() => onSelect(pick.fundIds)}
            className="group rounded-lg border border-slate-200 bg-white p-4 text-left transition hover:border-crimson hover:shadow-md"
          >
            <h4 className="text-sm font-bold text-slate-900 group-hover:text-crimson">
              {lang === "vi" ? pick.titleVi : pick.titleEn}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {lang === "vi" ? pick.descriptionVi : pick.descriptionEn}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}