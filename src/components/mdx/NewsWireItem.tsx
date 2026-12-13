import { IconArrowUpRight } from "@/components/DualToneIcons";

// BackScoop-style source-tagged briefing item for Weekly Signal memos.
// Renders as a left-ruled card with a tag chip, bold headline, 2–3 sentence
// impact summary, and a clickable source badge that opens the original.
interface NewsWireItemProps {
  tag: string;
  headline: string;
  summary: string;
  sourceName: string;
  sourceUrl: string;
}

export function NewsWireItem({
  tag,
  headline,
  summary,
  sourceName,
  sourceUrl,
}: NewsWireItemProps) {
  return (
    <aside className="my-5 border-l-[3px] border-royal bg-offwhite px-4 py-3.5 not-prose">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-midnight px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.15em] text-sky">
          {tag}
        </span>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-royal/40 bg-canvas px-2 py-0.5 text-[0.65rem] font-bold text-royal transition hover:border-royal hover:bg-royal hover:text-white"
        >
          {sourceName}
          <IconArrowUpRight size={11} />
        </a>
      </div>
      <p className="mt-2 text-sm font-bold leading-snug text-midnight">
        {headline}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{summary}</p>
    </aside>
  );
}