import type { Metadata } from "next";
import { IconArrowUpRight, IconBook, IconChart, IconGlobe } from "@/components/DualToneIcons";
import { AboutBody } from "@/components/AboutBody";
import { EditorialStandards } from "@/components/EditorialStandards";

export const metadata: Metadata = {
  title: "About & Research Methodology",
  description:
    "Founders waste months pitching the wrong funds. We organize public deal data, interview operators, and document startup failures so both sides make sharper decisions.",
  alternates: { canonical: "/about" },
};

// Layer icons only — all copy is language-reactive in AboutBody.
const layerIcons = [
  <IconBook size={24} key="fact" />,
  <IconGlobe size={24} key="observation" />,
  <IconChart size={24} key="analysis" />,
  <IconArrowUpRight size={24} key="hypothesis" />,
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <AboutBody icons={layerIcons} />
      <EditorialStandards />
    </div>
  );
}