import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { IconArrowUpRight, IconBook, IconChart, IconGlobe } from "@/components/DualToneIcons";

export const metadata: Metadata = {
  title: "About & Research Methodology",
  description:
    "Mekong Arc's 4-layer epistemic rigor standard — FACT, OBSERVATION, ANALYSIS, HYPOTHESIS — powering every bilingual VC research memo for Vietnam & SEA.",
  alternates: { canonical: "/about" },
};

const epistemicLayers = [
  {
    tag: "FACT",
    icon: <IconBook size={24} />,
    title: "Verified Primary Data",
    body: "Every claim traces to a Tier 1–3 source with explicit attribution and timestamp: fund disclosures, portfolio filings, regulatory registries. No fact enters a memo without provenance.",
  },
  {
    tag: "OBSERVATION",
    icon: <IconGlobe size={24} />,
    title: "Empirical Market Patterns",
    body: "Deal-flow patterns observed across operators and founders in the Vietnam / SEA ecosystem — labelled as observation, never presented as settled fact.",
  },
  {
    tag: "ANALYSIS",
    icon: <IconChart size={24} />,
    title: "Structured Synthesis",
    body: "Bottom-up market sizing and unit-economics modelling. Assumptions are shown, tables are semantic, and every figure is reproducible from cited inputs.",
  },
  {
    tag: "HYPOTHESIS",
    icon: <IconArrowUpRight size={24} />,
    title: "Falsifiable Theses + Bear Cases",
    body: "Forward-looking theses paired with explicit Red-Team bear cases — what would have to be true for us to be wrong. Every hypothesis is falsifiable and dated.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
        About
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-midnight sm:text-4xl">
        Research Methodology
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
        Mekong Arc is the canonical bilingual (VI / EN) research &amp; data hub
        for Vietnam and Southeast Asia venture capital.{" "}
        {SITE_CONFIG.taglineEn}{" "}
        <span className="text-slate-500">{SITE_CONFIG.taglineVi}</span> Every
        memo, dataset entry and market map is produced under a single
        epistemic standard.
      </p>

      <h2 className="mt-12 font-display text-2xl font-bold text-midnight">
        The 4-Layer Epistemic Rigor Standard
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
        Every claim in every memo is labelled with exactly one of four layers.
        This is how a founder knows what is verified, what is pattern, what is
        modelled, and what is a bet.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {epistemicLayers.map((layer, i) => (
          <div
            key={layer.tag}
            className="rounded-lg border border-divider bg-canvas p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              {layer.icon}
              <span className="rounded bg-midnight px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-sky">
                Layer {i + 1} · {layer.tag}
              </span>
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-midnight">
              {layer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {layer.body}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-2xl font-bold text-midnight">
        Built for Humans and AI Crawlers
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
        <li>
          Static generation (SSG) — instant loads, no database, nothing to
          break for readers or crawlers.
        </li>
        <li>
          Semantic HTML tables for every dataset; structured{" "}
          <code className="rounded bg-offwhite px-1.5 py-0.5 text-xs">
            JSON-LD
          </code>{" "}
          on every page.
        </li>
        <li>
          <Link href="/llms.txt" className="font-semibold text-royal hover:underline">
            /llms.txt
          </Link>{" "}
          and{" "}
          <Link href="/llms-full.txt" className="font-semibold text-royal hover:underline">
            /llms-full.txt
          </Link>{" "}
          expose clean Markdown summaries of all memos, methodology and the
          full VC directory for LLM citation.
        </li>
        <li>
          1-click citation: every memo and fund card produces a formatted
          attribution string (<em>Source: Mekong Arc…</em>).
        </li>
      </ul>

      <div className="mt-12 rounded-lg border border-divider bg-offwhite p-6">
        <h2 className="font-display text-xl font-bold text-midnight">
          Connect &amp; Submit
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Founders: submit decks through each fund&apos;s page in the{" "}
          <Link href="/directory" className="font-semibold text-royal hover:underline">
            VC Directory
          </Link>
          .{" "}
          {SITE_CONFIG.substackUrl || SITE_CONFIG.linkedinUrl
            ? "Researchers and LPs: reach us on Substack or LinkedIn — or email "
            : "Researchers and LPs: email "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-semibold text-royal hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
        {(SITE_CONFIG.substackUrl || SITE_CONFIG.linkedinUrl) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {SITE_CONFIG.substackUrl && (
              <a
                href={SITE_CONFIG.substackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-crimson px-4 py-2 text-sm font-bold text-white transition hover:bg-[#9d0017]"
              >
                Subscribe on Substack <IconArrowUpRight size={14} />
              </a>
            )}
            {SITE_CONFIG.linkedinUrl && (
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-divider bg-canvas px-4 py-2 text-sm font-bold text-midnight transition hover:border-royal"
              >
                LinkedIn <IconArrowUpRight size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}