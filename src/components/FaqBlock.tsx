export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqBlockProps {
  items: FaqItem[];
  title?: string;
}

export function FaqBlock({ items, title = "Key Questions & Answers" }: FaqBlockProps) {
  return (
    <section className="mt-10" aria-label={title}>
      <h2 className="text-[0.7rem] font-extrabold uppercase tracking-[0.2em] text-crimson">
        {title}
      </h2>
      <div className="mt-3 divide-y divide-divider rounded-lg border border-divider bg-canvas">
        {items.map((item) => (
          <details key={item.question} className="group px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-midnight marker:content-none">
              {item.question}
              <span
                aria-hidden
                className="shrink-0 text-royal transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}