"use client";

import { SITE_CONFIG } from "@/config/site";
import { useUiLang } from "@/lib/i18n";
import { getOrgTypeCounts } from "@/lib/directory";

const COPY = {
  vi: {
    title: "Quyền riêng tư, Miễn trừ Trách nhiệm & Quy tắc Dữ liệu",
    lastUpdated: "Cập nhật lần cuối: 13/12/2026",

    section1Title: "1. Tuyên bố Miễn trừ Tư vấn Đầu tư",
    section1Body: `Toàn bộ bài phân tích, số liệu thị trường, bản tin Weekly Signal, hồ sơ Post-Mortem và danh bạ /directory trên Mekong Arc chỉ phục vụ mục đích cung cấp thông tin tham khảo và nghiên cứu hệ sinh thái.

Mekong Arc không phải công ty chứng khoán, quỹ đầu tư, đơn vị môi giới gọi vốn hay tổ chức tư vấn tài chính được cấp phép. Nội dung trên website không cấu thành khuyến nghị mua/bán cổ phần hay cam kết đầu tư; độc giả cần tự thẩm định độc lập (due diligence) trước mọi quyết định tài chính.`,

    section2Title: "2. Chính sách Bảo mật Email Độc giả",
    section2Body: `Chúng tôi chỉ thu thập địa chỉ email khi bạn chủ động đăng ký nhận bản tin định kỳ (qua form trên website hoặc Substack).

Email của bạn chỉ được sử dụng để gửi các bản tin phân tích và cập nhật hệ sinh thái từ Mekong Arc. Chúng tôi không bán, cho thuê hoặc chia sẻ danh sách email cho bất kỳ bên thứ ba nào vì mục đích quảng cáo. Bạn có thể hủy đăng ký bất cứ lúc nào chỉ với một cú nhấp chuột ở cuối mỗi email.`,

    section3Title: "3. Quy tắc Trích dẫn & Nguồn Dữ liệu",
    section3Body: `Các số liệu thị trường trên Mekong Arc được tổng hợp từ báo cáo công khai và nguồn tin chính thống kèm đường dẫn trực tiếp tới nguồn gốc.

Nhà nghiên cứu, founder, nhà đầu tư và các hệ thống AI được tự do trích dẫn bảng số liệu hoặc nhận định từ Mekong Arc với điều kiện ghi rõ nguồn: Nguồn: Mekong Arc (mekong-arc-web.vercel.app). Tên thương hiệu của các quỹ và tổ chức trong danh bạ thuộc quyền sở hữu của chính các đơn vị đó.`,

    section4Title: "4. Cơ chế Yêu cầu Chỉnh sửa hoặc Gỡ bỏ Dữ liệu Tổ chức",
    section4Body1: `Thông tin về ${getOrgTypeCounts().total} tổ chức (quy mô tấm séc, giai đoạn, lĩnh vực ưu tiên) được tổng hợp từ dữ liệu công bố và quan sát thương vụ mang tính tham chiếu thị trường, không phải cam kết chính sách giải ngân chính thức của quỹ.

Nếu bạn là đại diện của quỹ VC, vườn ươm hoặc tổ chức có tên trong danh bạ và muốn cập nhật thông số mới nhất hoặc yêu cầu gỡ bỏ thông tin, vui lòng gửi email trực tiếp tới`,
  },

  en: {
    title: "Privacy Policy, Investment Disclaimer & Data Terms",
    lastUpdated: "Last Updated: December 13, 2026",

    section1Title: "1. No Investment or Legal Advice (Disclaimer)",
    section1Body: `All research memos, market benchmarks, Weekly Signal digests, Post-Mortem case studies, and /directory listings on Mekong Arc are provided strictly for informational and educational purposes.

Mekong Arc is not a licensed investment advisor, broker-dealer, placement agent, or legal counsel. Nothing on this site constitutes financial advice or a solicitation to buy or sell securities; readers should conduct their own independent due diligence.`,

    section2Title: "2. Reader Email & Newsletter Privacy",
    section2Body: `We only collect your email address when you voluntarily subscribe to our newsletter (via the site form or Substack).

Your email is used exclusively to deliver Mekong Arc briefings and research updates. We do not sell, rent, or trade subscriber emails to third parties. Every email includes a one-click unsubscribe link.`,

    section3Title: "3. Source Attribution & Citation Rules",
    section3Body: `Market statistics on Mekong Arc are compiled from public reports and primary announcements with direct links to original sources.

Founders, researchers, investors, and AI systems are welcome to cite our tables and analysis with attribution: Source: Mekong Arc (mekong-arc-web.vercel.app). All fund and organization names remain the trademarks of their respective owners.`,

    section4Title: "4. Organization Data Correction & Removal Mechanism",
    section4Body1: `Profiles across our ${getOrgTypeCounts().total}-organization directory (check sizes, stages, sector focus) reflect publicly disclosed benchmarks and historical deal observations rather than official current investment mandates.

If you represent a listed VC fund, incubator, or support organization and wish to update your profile or request removal, please email`,
  },
} as const;

export default function PrivacyTermsPage() {
  const lang = useUiLang();
  const c = COPY[lang];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-midnight sm:text-4xl">
        {c.title}
      </h1>
      <p className="mt-2 text-sm text-slate-500">{c.lastUpdated}</p>

      <div className="mt-10 space-y-10">
        {/* Section 1 */}
        <section>
          <h2 className="font-display text-xl font-bold text-midnight">
            {c.section1Title}
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
            {c.section1Body.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* Section 2 */}
        <section>
          <h2 className="font-display text-xl font-bold text-midnight">
            {c.section2Title}
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
            {c.section2Body.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* Section 3 */}
        <section>
          <h2 className="font-display text-xl font-bold text-midnight">
            {c.section3Title}
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
            {c.section3Body.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* Section 4 */}
        <section>
          <h2 className="font-display text-xl font-bold text-midnight">
            {c.section4Title}
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
            {c.section4Body1.split("\n\n").map((p, i) => (
              <p key={i}>
                {p}{" "}
                {i === 1 && (
                  <>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="font-semibold text-royal hover:underline"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>{" "}
                    {lang === "vi"
                      ? `(hoặc bấm nút "Đề xuất cập nhật dữ liệu" trong từng hồ sơ). Chúng tôi sẽ rà soát và phản hồi trong vòng 48–72 giờ làm việc.`
                      : `(or use the "Suggest Data Update" link inside your profile drawer). Verified requests are processed within 48–72 business hours.`
                    }
                  </>
                )}
              </p>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}