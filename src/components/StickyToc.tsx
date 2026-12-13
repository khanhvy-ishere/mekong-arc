"use client";

import { useEffect, useState } from "react";

interface TocItem {
  text: string;
  id: string;
  level: number;
}

// Sticky table of contents for memo pages (lg+ only). Auto-highlights the
// section currently in view via IntersectionObserver.
export function StickyToc({ headings }: { headings: TocItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="hidden lg:block lg:w-56 lg:shrink-0 xl:w-64"
    >
      <div className="sticky top-24">
        <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-slate-400">
          Nội dung / Contents
        </p>
        <ul className="mt-3 space-y-1.5 border-l border-divider">
          {headings.map((h) => {
            const isActive = activeId === h.id;
            return (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`block border-l-2 py-0.5 text-xs leading-snug transition ${
                    h.level === 3 ? "pl-6" : "pl-3"
                  } ${
                    isActive
                      ? "-ml-px border-royal font-bold text-royal"
                      : "-ml-px border-transparent font-medium text-slate-500 hover:border-slate-300 hover:text-midnight"
                  }`}
                >
                  {h.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}