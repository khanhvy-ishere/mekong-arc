import { MdxTable } from "@/components/MdxTable";

// The wrapper receives the rendered <table> as children (MDX renders the
// element itself, so MdxTable must not emit its own <table> tag).
export const mdxComponents = { table: MdxTable };