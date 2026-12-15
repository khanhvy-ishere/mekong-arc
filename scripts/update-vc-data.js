#!/usr/bin/env node

// Script to update VC directory with new fields and enriched data
const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, '../src/data/vc-directory.json');
const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

// Update function for specific funds
const updates = {
  'do-ventures': {
    productStage: 'early-revenue',
    outreachMethod: 'warm-intro',
    lessSolicited: false,
    notableVietnamPortfolio: ['Coolmate', 'Azota', 'Cooky', 'Palexy', 'Metub', 'MFast', 'Ringle'],
    verificationNote: {
      vi: 'Triết lý "Grow by Doing". Đã đầu tư Coolmate vòng $6M năm 2025 cùng Vertex Ventures. Theo dõi tăng trưởng đều đặn.',
      en: 'Philosophy: "Grow by Doing". Invested in Coolmate $6M round in 2025 with Vertex Ventures. Consistent growth tracking.'
    }
  },
  'ascend-vietnam-ventures': {
    productStage: 'scaling',
    outreachMethod: 'direct-email',
    lessSolicited: false,
    notableVietnamPortfolio: ['Sky Mavis', 'ELSA', 'Coolmate'],
    verificationNote: {
      vi: '100+ công ty đầu tư, $1.8B vốn gọi được bởi các founder danh mục, 3 kỳ lân từ Seed, 13 exits. Sáng kiến SHINE cho nữ founder.',
      en: '100+ portfolio companies, $1.8B raised by founders, 3 unicorns from Seed stage, 13 exits. SHINE initiative for female founders.'
    }
  },
  'vinacapital-ventures': {
    productStage: 'scaling',
    outreachMethod: 'online-form',
    lessSolicited: true,
    verificationNote: {
      vi: 'Series A+ cho mô hình tài sản nhẹ (Ecomobi, UrBox, Anvui, Homebase). Tháng 04/2026 được chọn đồng dẫn dắt quỹ VC đổi mới sáng tạo TP.HCM. LƯU Ý: Quy mô séc VC Không công bố (Undisclosed). AUM $3.8 tỷ là tổng tài sản quản lý của toàn tập đoàn VinaCapital qua 7 lớp tài sản, không phải riêng quỹ VC.',
      en: 'Series A+ for asset-light models (Ecomobi, UrBox, Anvui, Homebase). April 2026: selected as co-lead for HCMC innovation VC fund. NOTE: VC check size Undisclosed. $3.8B AUM is total assets under management across VinaCapital Group 7 asset classes, not VC fund alone.'
    }
  },
  'thinkzone-ventures': {
    productStage: 'early-revenue',
    outreachMethod: 'warm-intro',
    lessSolicited: false,
    notableVietnamPortfolio: ['AVES'],
    verificationNote: {
      vi: 'Bổ sung thương vụ AVES (Seed, 12/2026). Tập trung vào AI và công nghệ sâu cho thị trường Việt Nam.',
      en: 'Added AVES deal (Seed, Dec 2026). Focus on AI and deep tech for Vietnam market.'
    }
  },
  'monks-hill-ventures': {
    productStage: 'scaling',
    outreachMethod: 'warm-intro',
    lessSolicited: true,
    notableVietnamPortfolio: ['ELSA', 'Vucar', 'Ninja Van'],
    verificationNote: {
      vi: 'Đầu tư Seed đến Series A khu vực. Portfolio mạnh về logistics và SaaS Đông Nam Á.',
      en: 'Seed to Series A regional investments. Strong portfolio in Southeast Asian logistics and SaaS.'
    }
  },
  'openspace-ventures': {
    productStage: 'early-revenue',
    outreachMethod: 'direct-email',
    lessSolicited: false,
    notableVietnamPortfolio: ['Finhay', 'Every Half Coffee Roasters'],
    verificationNote: {
      vi: '6 quỹ, 45+ công ty, có văn phòng TP.HCM. Đầu tư từ Pre-Series A. Đã đầu tư Finhay và Every Half Coffee Roasters (2024).',
      en: '6 funds, 45+ companies, has HCMC office. Invests from Pre-Series A. Portfolio includes Finhay and Every Half Coffee Roasters (2024).'
    }
  },
  'vsv-capital': {
    productStage: 'idea-mvp',
    outreachMethod: 'online-form',
    lessSolicited: false,
    notableVietnamPortfolio: ['Base.vn', 'Lozi', 'Ship60'],
    verificationNote: {
      vi: 'Chương trình tăng tốc: tối đa $50K/đội. VSV-NA Ventures tối đa $40K. Danh mục tiêu biểu: Base.vn, Lozi, Ship60.',
      en: 'Acceleration program: up to $50K/team. VSV-NA Ventures up to $40K. Notable portfolio: Base.vn, Lozi, Ship60.'
    }
  }
};

// Add new funds that don't exist yet
const newFunds = [
  {
    id: 'ansible-ventures',
    name: 'Ansible Ventures',
    hq: 'Vietnam',
    offices: ['Ho Chi Minh City'],
    stages: ['Pre-Seed', 'Seed'],
    ticketSize: '$100K – $500K',
    checkMinUsd: 100000,
    checkMaxUsd: 500000,
    sectors: ['Consumer', 'B2B SaaS', 'Internet'],
    notableVietnamPortfolio: ['Zitore', 'Curieous', 'NativeX', 'Flex'],
    websiteUrl: 'https://ansible.vc',
    submissionUrl: 'https://ansible.vc/contact',
    thesis: {
      vi: 'Linh hoạt dẫn dắt vòng hoặc đồng đầu tư cho consumer internet và SME SaaS tại Việt Nam.',
      en: 'Flexible lead or co-invest for consumer internet and SME SaaS in Vietnam.'
    },
    lastVerified: '2026-12-15',
    organizationType: 'VC Fund',
    directVerified: false,
    pitchApproach: {
      vi: 'Chấp nhận cả cold email và warm intro. Phản hồi nhanh trong 3-5 ngày làm việc.',
      en: 'Accepts both cold emails and warm intros. Quick response within 3-5 business days.'
    },
    activityStatus: 'active',
    productStage: 'early-revenue',
    outreachMethod: 'direct-email',
    lessSolicited: true,
    verificationNote: {
      vi: 'Đầu tư Pre-Seed & Seed, linh hoạt dẫn dắt vòng hoặc đồng đầu tư. Portfolio: Zitore, Curieous, NativeX, Flex.',
      en: 'Pre-Seed & Seed investments, flexible lead or co-invest. Portfolio: Zitore, Curieous, NativeX, Flex.'
    }
  },
  {
    id: 'reazon-capital',
    name: 'Reazon Capital',
    hq: 'Japan',
    offices: ['Tokyo', 'Ho Chi Minh City'],
    stages: ['Seed', 'Series A'],
    ticketSize: '$500K – $2M',
    checkMinUsd: 500000,
    checkMaxUsd: 2000000,
    sectors: ['Consumer', 'Gaming', 'Internet'],
    notableVietnamPortfolio: ['Kamereo', 'Validus Vietnam', 'Vulcan Augmetics', 'CuboRex'],
    websiteUrl: 'https://www.reazonholdings.com',
    submissionUrl: 'https://www.reazonholdings.com/contact',
    thesis: {
      vi: 'Đầu tư từ vốn tự có trên bảng cân đối kế toán của Reazon Holdings nên không chịu áp lực thoái vốn theo chu kỳ quỹ 10 năm.',
      en: 'Invests from balance sheet capital of Reazon Holdings, not subject to 10-year fund cycle exit pressure.'
    },
    lastVerified: '2026-12-15',
    organizationType: 'VC Fund',
    directVerified: false,
    pitchApproach: {
      vi: 'Ưu tiên warm intro qua đối tác Nhật Bản hoặc founder đã có doanh thu thực tế.',
      en: 'Prefers warm intros via Japanese partners or founders with proven revenue.'
    },
    activityStatus: 'selective',
    productStage: 'early-revenue',
    outreachMethod: 'warm-intro',
    lessSolicited: true,
    verificationNote: {
      vi: 'Không chịu áp lực thoái vốn theo chu kỳ quỹ 10 năm. Danh mục VN: Kamereo, Validus Vietnam, Vulcan Augmetics, CuboRex.',
      en: 'Not subject to 10-year fund cycle exit pressure. VN portfolio: Kamereo, Validus Vietnam, Vulcan Augmetics, CuboRex.'
    }
  },
  {
    id: 'nexea',
    name: 'NEXEA',
    hq: 'Vietnam',
    offices: ['Ho Chi Minh City'],
    stages: ['Seed', 'Series A'],
    ticketSize: '$50K – $1M',
    checkMinUsd: 50000,
    checkMaxUsd: 1000000,
    sectors: ['B2B SaaS', 'Fintech', 'HealthTech'],
    notableVietnamPortfolio: [],
    websiteUrl: 'https://nexea.vc',
    submissionUrl: 'https://nexea.vc/apply',
    thesis: {
      vi: 'Yêu cầu bắt buộc có doanh thu sớm (early-revenue) trước khi đầu tư. Tập trung vào B2B và fintech.',
      en: 'Requires early-revenue stage before investing. Focus on B2B and fintech.'
    },
    lastVerified: '2026-12-15',
    organizationType: 'VC Fund',
    directVerified: false,
    pitchApproach: {
      vi: 'Nộp đơn qua form website kèm pitch deck và financial projections. Cần có doanh thu tối thiểu $10K/tháng.',
      en: 'Submit via website form with pitch deck and financial projections. Minimum $10K/month revenue required.'
    },
    activityStatus: 'active',
    productStage: 'early-revenue',
    outreachMethod: 'online-form',
    lessSolicited: false,
    verificationNote: {
      vi: 'Ticket size $50K–$1M. Yêu cầu bắt buộc productStage: "early-revenue".',
      en: 'Ticket size $50K–$1M. Mandatory requirement: productStage "early-revenue".'
    }
  },
  {
    id: 'gentree-fund',
    name: 'Gentree Fund',
    hq: 'Vietnam',
    offices: ['Hanoi'],
    stages: ['Seed', 'Series A'],
    ticketSize: '$200K – $1.5M',
    checkMinUsd: 200000,
    checkMaxUsd: 1500000,
    sectors: ['AI / DeepTech', 'B2B SaaS'],
    notableVietnamPortfolio: ['AI Hay'],
    websiteUrl: 'https://gentree.fund',
    submissionUrl: 'https://gentree.fund/contact',
    thesis: {
      vi: 'Đầu tư vào AI và công nghệ sâu tại Việt Nam. Đã tham gia vòng Series A $8M của AI Hay (12/2026).',
      en: 'Invests in AI and deep tech in Vietnam. Participated in AI Hay $8M Series A (Dec 2026).'
    },
    lastVerified: '2026-12-15',
    organizationType: 'VC Fund',
    directVerified: false,
    pitchApproach: {
      vi: 'Ưu tiên warm intro hoặc kết nối qua sự kiện công nghệ.Cold email ít hiệu quả.',
      en: 'Prefers warm intros or connections via tech events. Cold emails less effective.'
    },
    activityStatus: 'active',
    productStage: 'early-revenue',
    outreachMethod: 'warm-intro',
    lessSolicited: false,
    verificationNote: {
      vi: 'Tham gia vòng Series A $8M của AI Hay (12/2026) cùng OSK-SBI Venture Partners.',
      en: 'Participated in AI Hay $8M Series A (Dec 2026) with OSK-SBI Venture Partners.'
    }
  },
  {
    id: 'osk-sbi-ventures',
    name: 'OSK-SBI Venture Partners',
    hq: 'Japan',
    offices: ['Tokyo', 'Ho Chi Minh City'],
    stages: ['Seed', 'Series A'],
    ticketSize: '$300K – $2M',
    checkMinUsd: 300000,
    checkMaxUsd: 2000000,
    sectors: ['AI / DeepTech', 'B2B SaaS', 'Fintech'],
    notableVietnamPortfolio: ['AI Hay', 'Vucar'],
    websiteUrl: 'https://www.osk-sbi.com',
    submissionUrl: 'https://www.osk-sbi.com/contact',
    thesis: {
      vi: 'Liên doanh giữa OSK Corporation (Nhật) và SBI Holdings. Đầu tư vào công nghệ Nhật-Việt.',
      en: 'Joint venture between OSK Corporation (Japan) and SBI Holdings. Invests in Japan-Vietnam tech.'
    },
    lastVerified: '2026-12-15',
    organizationType: 'VC Fund',
    directVerified: false,
    pitchApproach: {
      vi: 'Ưu tiên startup có liên hệ thị trường Nhật Bản hoặc công nghệ phù hợp với chiến lược Nhật-Việt.',
      en: 'Prefers startups with Japan market connections or technology aligned with Japan-Vietnam strategy.'
    },
    activityStatus: 'active',
    productStage: 'early-revenue',
    outreachMethod: 'warm-intro',
    lessSolicited: true,
    verificationNote: {
      vi: 'Tham gia vòng Series A $8M của AI Hay (12/2026) và vòng Seed của Vucar (11/2026).',
      en: 'Participated in AI Hay $8M Series A (Dec 2026) and Vucar Seed round (Nov 2026).'
    }
  },
  {
    id: 'cyberagent-capital',
    name: 'CyberAgent Capital',
    hq: 'Japan',
    offices: ['Tokyo', 'Singapore'],
    stages: ['Seed', 'Series A', 'Series B+'],
    ticketSize: '$500K – $3M',
    checkMinUsd: 500000,
    checkMaxUsd: 3000000,
    sectors: ['Consumer', 'Internet', 'Gaming'],
    notableVietnamPortfolio: [],
    websiteUrl: 'https://capital.cyberagent.co.jp',
    submissionUrl: 'https://capital.cyberagent.co.jp/contact',
    thesis: {
      vi: 'Quỹ CVC của CyberAgent (Nhật). Đầu tư vào internet và gaming Đông Nam Á. Có doanh thu sớm mới xét.',
      en: 'CVC of CyberAgent (Japan). Invests in Southeast Asian internet and gaming. Requires early revenue.'
    },
    lastVerified: '2026-12-15',
    organizationType: 'VC Fund',
    directVerified: false,
    pitchApproach: {
      vi: 'Chỉ xem xét startup có doanh thu thực tế. Nộp qua form online hoặc giới thiệu từ portfolio.',
      en: 'Only considers startups with real revenue. Submit via online form or portfolio referral.'
    },
    activityStatus: 'active',
    productStage: 'early-revenue',
    outreachMethod: 'online-form',
    lessSolicited: true,
    verificationNote: {
      vi: 'Yêu cầu bắt buộc có doanh thu. Ticket size $500K–$3M. Tập trung internet và gaming.',
      en: 'Mandatory revenue requirement. Ticket size $500K–$3M. Focus on internet and gaming.'
    }
  }
];

// Update existing funds
data.funds = data.funds.map(fund => {
  if (updates[fund.id]) {
    return { ...fund, ...updates[fund.id] };
  }
  return fund;
});

// Add new funds
data.funds.push(...newFunds);

// Update metadata
data.metadata.lastVerified = '2026-12-15';
data.metadata.totalFunds = data.funds.length;

// Write back
fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), 'utf8');

console.log(`✅ Updated ${Object.keys(updates).length} existing funds`);
console.log(`✅ Added ${newFunds.length} new funds`);
console.log(`✅ Total funds: ${data.funds.length}`);