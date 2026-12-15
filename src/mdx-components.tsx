import React from "react";
import { MdxTable } from "@/components/MdxTable";
import { RelatedSolution } from "@/components/mdx/RelatedSolution";
import { NewsWireItem } from "@/components/mdx/NewsWireItem";
import { VerificationBox } from "@/components/mdx/VerificationBox";
import { AnalystTake } from "@/components/mdx/AnalystTake";
import { SaasValuationCalculator } from "@/components/SaasValuationCalculator";

// The table wrapper receives the rendered <table> as children (MDX renders
// the element itself, so MdxTable must not emit its own <table> tag).
export const mdxComponents = {
  table: MdxTable,
  RelatedSolution,
  NewsWireItem,
  VerificationBox,
  AnalystTake,
  SaasValuationCalculator,
};

// Heading overrides that emit anchor ids so the sticky TOC on memo pages can
// deep-link into the body. Must stay in sync with getHeadings() in
// lib/insights.ts (same GitHub-style slug algorithm).
function slugify(text: string): string {
  const stripped = text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_~<]/g, "")
    .trim();
  let id = stripped
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
  try {
    id = encodeURI(id).replace(/%5B/g, "[").replace(/%5D/g, "]");
  } catch {
    /* keep raw id */
  }
  return id;
}

function flattenChildren(children: unknown): string {
  if (children == null || typeof children === "boolean") return "";
  if (typeof children === "string" || typeof children === "number")
    return String(children);
  if (Array.isArray(children)) return children.map(flattenChildren).join("");
  if (typeof children === "object" && "props" in (children as object)) {
    const el = children as { props?: { children?: unknown } };
    return flattenChildren(el.props?.children);
  }
  return "";
}

function makeHeading(tag: "h2" | "h3") {
  return function Heading({ children }: React.PropsWithChildren) {
    const id = slugify(flattenChildren(children));
    return React.createElement(tag, { id }, children);
  };
}

export const headingComponents = {
  h2: makeHeading("h2"),
  h3: makeHeading("h3"),
};