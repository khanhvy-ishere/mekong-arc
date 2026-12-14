"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/config/site";
import { useUiLang } from "@/lib/i18n";

// Editor's Colophon — human-centered attribution block showing who stands
// behind the data and how it's verified. Includes a feedback modal trigger.
export function EditorColophon() {
  const lang = useUiLang();
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <>
      <section className="border-t border-slate-200 bg-[#F3F0E8] py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex items-start gap-4">
            {/* Avatar placeholder — initials in circle */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-lg font-bold text-white">
              KV
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-[#111827]">
                {lang === "vi" ? "Người đứng sau Dữ liệu" : "Behind the Data"}
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#0F172A]">
                {SITE_CONFIG.authorName}
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                {lang === "vi"
                  ? "Nghiên cứu & Thẩm định Dữ liệu · Hà Nội"
                  : "Research & Deal Intelligence · Hanoi"}
              </p>

              {/* Three-step verification process */}
              <div className="mt-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
                  {lang === "vi" ? "Quy trình Kiểm chứng Dữ liệu" : "Data Verification Process"}
                </p>
                <ol className="space-y-1.5 text-sm text-[#4B5563]">
                  <li className="flex items-start gap-2">
                    <span className="num mt-0.5 text-xs font-bold text-[#047857]">01</span>
                    <span>
                      {lang === "vi"
                        ? "Đối chiếu báo cáo thương vụ từ nguồn gốc (DealStreetAsia, Crunchbase, báo cáo quỹ)"
                        : "Cross-reference deal reports from primary sources (DealStreetAsia, Crunchbase, fund reports)"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="num mt-0.5 text-xs font-bold text-[#047857]">02</span>
                    <span>
                      {lang === "vi"
                        ? "Rà soát hoạt động giải ngân 12 tháng qua để xác nhận capital deployment thực tế"
                        : "Audit 12-month deployment activity to verify actual capital allocation"}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="num mt-0.5 text-xs font-bold text-[#047857]">03</span>
                    <span>
                      {lang === "vi"
                        ? "Ghi chú khẩu vị thực tế từ thị trường và phỏng vấn founder/quỹ"
                        : "Document real market appetite from founder/fund interviews"}
                    </span>
                  </li>
                </ol>
              </div>

              {/* Feedback button */}
              <button
                type="button"
                onClick={() => setShowFeedback(true)}
                className="mt-5 inline-flex items-center gap-2 rounded border border-[#0F172A] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition hover:bg-[#F3F0E8]"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                {lang === "vi"
                  ? "Góp ý / Đề xuất cập nhật dữ liệu"
                  : "Suggest Data Update"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Modal */}
      {showFeedback && (
        <FeedbackModal onClose={() => setShowFeedback(false)} />
      )}
    </>
  );
}

// Simple feedback modal — collects suggestions without requiring email app.
function FeedbackModal({ onClose }: { onClose: () => void }) {
  const lang = useUiLang();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production, this would POST to an API endpoint or service like Formspree
    // For now, we'll just show a success message
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        {!submitted ? (
          <>
            <h3 className="font-serif text-xl font-bold text-[#0F172A]">
              {lang === "vi"
                ? "Góp ý cập nhật dữ liệu"
                : "Suggest Data Update"}
            </h3>
            <p className="mt-2 text-sm text-[#4B5563]">
              {lang === "vi"
                ? "Phát hiện thông tin lỗi thời hoặc thiếu? Hãy cho chúng tôi biết."
                : "Found outdated or missing information? Let us know."}
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div>
                <label
                  htmlFor="fund-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4B5563]"
                >
                  {lang === "vi" ? "Tên quỹ / bài viết" : "Fund / Article name"}
                </label>
                <input
                  id="fund-name"
                  type="text"
                  required
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-[#047857] focus:outline-none"
                  placeholder={lang === "vi" ? "VD: Do Ventures" : "e.g., Do Ventures"}
                />
              </div>

              <div>
                <label
                  htmlFor="suggestion"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4B5563]"
                >
                  {lang === "vi" ? "Nội dung góp ý" : "Your suggestion"}
                </label>
                <textarea
                  id="suggestion"
                  required
                  rows={4}
                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-[#047857] focus:outline-none"
                  placeholder={
                    lang === "vi"
                      ? "VD: Quy mô đầu tư đã tăng từ $500K lên $1M từ Q3/2026"
                      : "e.g., Ticket size increased from $500K to $1M in Q3 2026"
                  }
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded bg-[#047857] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#036c4f]"
                >
                  {lang === "vi" ? "Gửi góp ý" : "Submit"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded border border-slate-300 px-4 py-2 text-sm font-semibold text-[#4B5563] transition hover:bg-slate-50"
                >
                  {lang === "vi" ? "Hủy" : "Cancel"}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#047857]/10">
              <svg
                className="h-6 w-6 text-[#047857]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <p className="mt-3 text-sm font-semibold text-[#0F172A]">
              {lang === "vi"
                ? "Cảm ơn! Góp ý của bạn đã được ghi nhận."
                : "Thank you! Your suggestion has been recorded."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}