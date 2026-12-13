import {
  CURATED_SOURCE_GROUPS,
  TOTAL_CURATED_SOURCES,
} from "@/lib/curated-sources";
import { IconArrowUpRight } from "@/components/DualToneIcons";
import { t, type UiLang } from "@/lib/i18n";

// Tier-1/2/3 source registry — used both as the full "Curated Sources" tab
// and as the compact right-column summary box (compact prop).
export function CuratedSourcesPanel({
  lang,
  compact = false,
}: {
  lang: UiLang;
  compact?: boolean;
}) {
  return (
    <section
      className={
        compact
          ? "border-t-2 border-midnight bg-canvas p-5"
          : "border-t-2 border-midnight"
      }
      aria-label={t("sourcesPanelTitle", lang)}
    >
      <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-crimson">
        {t("sourcesCountLabel", lang)} · {TOTAL_CURATED_SOURCES}
      </p>
      <h2
        className={
          compact
            ? "mt-1 font-display text-lg font-bold text-midnight"
            : "mt-1 font-display text-2xl font-bold text-midnight sm:text-3xl"
        }
      >
        {t("sourcesPanelTitle", lang)}
      </h2>
      {!compact && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          {t("sourcesPanelIntro", lang)}
        </p>
      )}

      <div className={compact ? "mt-4 space-y-4" : "mt-8 grid gap-8 lg:grid-cols-3"}>
        {CURATED_SOURCE_GROUPS.map((group, gi) => (
          <div
            key={group.en}
            className={
              compact && gi > 0 ? "border-t border-divider pt-4" : ""
            }
          >
            <h3 className="flex items-baseline gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-midnight">
              <span className="num text-crimson">
                {String(gi + 1).padStart(2, "0")}
              </span>
              {lang === "vi" ? group.vi : group.en}
            </h3>
            <ul
              className={
                compact
                  ? "mt-2 divide-y divide-divider"
                  : "mt-3 divide-y divide-divider border-t border-divider"
              }
            >
              {group.sources.map((source) => (
                <li key={source.name} className="py-2.5">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <span className="flex items-baseline gap-1.5 text-sm font-bold text-midnight transition group-hover:text-royal">
                      {source.name}
                      <IconArrowUpRight
                        size={12}
                        className="shrink-0 translate-y-px opacity-50 transition group-hover:opacity-100"
                      />
                    </span>
                    <span
                      className={`mt-0.5 block leading-snug text-slate-500 ${
                        compact ? "text-xs" : "text-xs sm:text-[0.8rem]"
                      }`}
                    >
                      {lang === "vi" ? source.vi : source.en}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <aside className="mt-8 rounded-r-lg border-l-4 border-crimson bg-offwhite p-5">
        <h3 className="text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-crimson">
          {t("usagePrinciplesTitle", lang)}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {t("usagePrinciplesBody", lang)}
        </p>
      </aside>
    </section>
  );
}