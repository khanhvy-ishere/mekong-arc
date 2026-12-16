/**
 * Editorial standards content — edit this file to update the "How We Work"
 * section on /about and /methodology pages without touching UI code.
 *
 * Owner-approved copy (Phase 2.1, 2026-12-16).
 */

export interface EditorialStandard {
  id: string;
  icon: "verification" | "sourcing" | "execution";
  titleVi: string;
  titleEn: string;
  bodyVi: string;
  bodyEn: string;
}

export const EDITORIAL_STANDARDS: EditorialStandard[] = [
  {
    id: "verification",
    icon: "verification",
    titleVi: "Kiểm chứng Dữ liệu (Verification)",
    titleEn: "Data Verification",
    bodyVi:
      "Mekong Arc ưu tiên nguồn sơ cấp và đối chiếu các số liệu trọng yếu với tài liệu gốc trước khi xuất bản. Các chỉ số suy diễn từ nhiều nguồn (ví dụ: tổng vốn đầu tư, số lượng thương vụ) đều được ghi rõ là ước tính, kèm phạm vi và phương pháp ước tính khi cần thiết.",
    bodyEn:
      "Mekong Arc prioritizes primary sources and checks material numerical claims against original documentation before publication. Figures derived from multiple sources (e.g., total investment volume, deal counts) are labelled as estimates, with scope and methodology noted where necessary.",
  },
  {
    id: "sourcing",
    icon: "sourcing",
    titleVi: "Kết nối Thực địa (Field Observations)",
    titleEn: "Field Observations",
    bodyVi:
      "Khi có điều kiện tiếp cận, Mekong Arc bổ sung dữ liệu công khai bằng phỏng vấn trực tiếp với nhà sáng lập, người vận hành và nhà đầu tư tại Việt Nam & Đông Nam Á. Những quan sát thực địa này giúp ghi nhận các chi tiết không xuất hiện trên báo chí, đồng thời được phân biệt rõ với dữ liệu thứ cấp.",
    bodyEn:
      "Where access permits, Mekong Arc complements public data with interviews of founders, operators and investors across Vietnam & Southeast Asia. These field observations capture details absent from press coverage and are clearly distinguished from secondary-source data.",
  },
  {
    id: "execution",
    icon: "execution",
    titleVi: "Đánh giá Thực thi (Execution Analysis)",
    titleEn: "Execution Analysis",
    bodyVi:
      "Mekong Arc phân tích doanh nghiệp thông qua mô hình kinh doanh, động lực kinh tế, hành vi của khách hàng và năng lực thực thi của đội ngũ sáng lập. Cách tiếp cận này nhằm xác định đâu là lợi thế bền vững, đâu là tăng trưởng nhờ điều kiện thị trường tạm thời, và đâu là rủi ro có thể quản trị được.",
    bodyEn:
      "Mekong Arc examines businesses through their business models, economic drivers, customer behaviour and founding-team execution. This approach helps distinguish durable advantages from growth driven by temporary market conditions, and identifies risks that can be managed.",
  },
];