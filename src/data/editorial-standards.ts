/**
 * Editorial standards content — edit this file to update the "How We Work"
 * section on /about and /methodology pages without touching UI code.
 *
 * Each standard has a bilingual title, a placeholder body, and an icon key.
 * Replace [ĐIỀN CÂU VĂN CỦA BẠN TẠI ĐÂY] with your actual copy.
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
      "[ĐIỀN CÂU VĂN CỦA BẠN TẠI ĐÂY — Ví dụ: Mọi số liệu trên Mekong Arc đều được đối chiếu với ít nhất 2 nguồn độc lập trước khi xuất bản. Chúng tôi không trích dẫn lại thông cáo báo chí mà không kiểm tra tính nhất quán với dữ liệu giao dịch thực tế.]",
    bodyEn:
      "[FILL YOUR COPY HERE — e.g. Every statistic on Mekong Arc is cross-checked against at least two independent sources before publication. We do not repurpose press releases without verifying consistency with actual deal data.]",
  },
  {
    id: "sourcing",
    icon: "sourcing",
    titleVi: "Kết nối Thực địa (Proprietary Sourcing)",
    titleEn: "Proprietary Sourcing",
    bodyVi:
      "[ĐIỀN CÂU VĂN CỦA BẠN TẠI ĐÂY — Ví dụ: Ngoài dữ liệu công khai, chúng tôi duy trì mạng lưới phỏng vấn trực tiếp với founder, operator và nhà đầu tư tại Việt Nam & Đông Nam Á để ghi nhận quan sát thực địa không xuất hiện trên báo chí.]",
    bodyEn:
      "[FILL YOUR COPY HERE — e.g. Beyond public data, we maintain a network of direct interviews with founders, operators, and investors across Vietnam & SEA to capture ground-level observations that never reach the press.]",
  },
  {
    id: "execution",
    icon: "execution",
    titleVi: "Đánh giá Thực thi Đội ngũ (Execution Assessment)",
    titleEn: "Execution Assessment",
    bodyVi:
      "[ĐIỀN CÂU VĂN CỦA BẠN TẠI ĐÂY — Ví dụ: Khi thẩm định một startup, chúng tôi đánh giá không chỉ thị trường và sản phẩm mà còn toc độ ra quyết định, nhịp ship sản phẩm, và khả năng thích nghi của đội ngũ sáng lập dưới áp lực.]",
    bodyEn:
      "[FILL YOUR COPY HERE — e.g. When assessing a startup, we evaluate not just market and product but also decision velocity, shipping cadence, and founding-team adaptability under pressure.]",
  },
];