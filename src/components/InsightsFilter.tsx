"use client";

// Category pill filter for /insights — works in both VI and EN because it
// only filters by the category strings present in frontmatter.
interface InsightsFilterProps {
  categories: string[];
  active: string;
  counts: Record<string, number>;
  allLabel: string;
  onChange: (category: string) => void;
}

export function InsightsFilter({
  categories,
  active,
  counts,
  allLabel,
  onChange,
}: InsightsFilterProps) {
  const pill = (label: string, value: string, count?: number) => {
    const isActive = active === value;
    return (
      <button
        key={value}
        type="button"
        onClick={() => onChange(value)}
        aria-pressed={isActive}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
          isActive
            ? "border-midnight bg-midnight text-white"
            : "border-divider bg-canvas text-slate-600 hover:border-royal hover:text-royal"
        }`}
      >
        {label}
        {count !== undefined && (
          <span
            className={`rounded-full px-1.5 text-[0.6rem] font-bold ${
              isActive ? "bg-white/20" : "bg-offwhite text-slate-400"
            }`}
          >
            {count}
          </span>
        )}
      </button>
    );
  };

  return (
    <div
      className="mt-6 flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Filter by category"
    >
      {pill(allLabel, "All", Object.values(counts).reduce((a, b) => a + b, 0))}
      {categories.map((cat) => pill(cat, cat, counts[cat] ?? 0))}
    </div>
  );
}