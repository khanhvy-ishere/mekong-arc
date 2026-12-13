import { MdxTable } from "@/components/MdxTable";
import { RelatedSolution } from "@/components/mdx/RelatedSolution";

// The table wrapper receives the rendered <table> as children (MDX renders
// the element itself, so MdxTable must not emit its own <table> tag).
export const mdxComponents = {
  table: MdxTable,
  RelatedSolution,
};