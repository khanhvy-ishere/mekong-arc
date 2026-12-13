"use client";

import { useUiLang } from "@/lib/i18n";

// Shown once, under the Incubators & Accelerators group heading on the
// directory page — explains the hybrid operating-model annotation.
export function HybridModelBadge() {
  const lang = useUiLang();
  return (
    <p className="w-full text-[0.7rem] italic leading-snug text-slate-500">
      {lang === "vi"
        ? "Một số tổ chức là mô hình kết hợp — vừa chạy chương trình tăng tốc / ươm tạo, vừa giải ngân vốn. Xem ghi chú mô hình vận hành dưới nhãn loại hình."
        : "Some organizations are hybrid — they run acceleration / incubation programs and also write cheques. See the operating-model note under the type badge."}
    </p>
  );
}