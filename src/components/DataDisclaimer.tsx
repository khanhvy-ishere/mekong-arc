// Data Provenance disclaimer — shown under the /directory table and inside
// the org profile drawer. Ticket sizes & sector focus are historical market
// benchmarks, not official current investment mandates.
export function DataDisclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={`rounded-lg border border-divider bg-offwhite ${
        compact ? "mt-4 p-3.5" : "mt-6 p-4"
      }`}
      aria-label="Data provenance disclaimer"
    >
      <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-slate-500">
        Data Note / Lưu ý dữ liệu
      </p>
      <p
        className={`mt-2 leading-relaxed text-slate-600 ${
          compact ? "text-xs" : "text-xs sm:text-sm"
        }`}
      >
        <span className="font-semibold text-midnight">EN:</span> Data Note:
        Ticket sizes and sector preferences reflect publicly disclosed ranges
        and historical deal observations verified as of Dec 2026. They serve as
        market benchmarks rather than official current investment mandates.
        Fund representatives may request updates via the correction link.
      </p>
      <p
        className={`mt-2 leading-relaxed text-slate-600 ${
          compact ? "text-xs" : "text-xs sm:text-sm"
        }`}
      >
        <span className="font-semibold text-midnight">VI:</span> Lưu ý dữ liệu:
        Khoảng đầu tư (Ticket size) và khẩu vị ngành được tổng hợp từ thông tin
        công bố và lịch sử thương vụ tính đến tháng 12/2026, mang tính tham
        chiếu thị trường và không đồng nghĩa với cam kết chính sách giải ngân
        hiện hành của quỹ.
      </p>
    </aside>
  );
}

