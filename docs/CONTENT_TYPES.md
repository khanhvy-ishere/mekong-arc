# Mekong Arc — Content Types & Taxonomy

## Six editorial types (what a piece *is*)

| Type | Purpose | Typical shape |
|------|---------|---------------|
| **Deep Research** | Original investigation with proprietary analysis | Long-form, evidence ledger, competing hypotheses |
| **Market Intelligence** | State of a market/sector at a point in time | Data-driven, tables, benchmarks, sourced numbers |
| **Explainers** | How something works for a non-expert reader | Mechanism-first, plain language, minimal jargon |
| **Case Studies** | One company/deal/event examined closely | Narrative + analysis, lessons extracted |
| **Perspectives** | A reasoned point of view from Mekong Arc | Opinion clearly labeled as such, argued not asserted |
| **Conversations** | Interview/dialogue formats | Q&A or transcript-derived, attribution preserved |

## What editorial types are NOT

Editorial type is **separate from**:

- **Category** (`category` frontmatter: Investment Thesis, Market Map,
  Weekly Signal, Post-Mortem, Builder Radar) — the nav/vertical axis.
- **Tags** (`tags` frontmatter) — topic keywords.
- **Series** — recurring numbered franchises. *Weekly Signal, Post-Mortem,
  Builder Radar, and the planned "Research Revisited" are series, NOT
  editorial types.*
- **Language** (vi/en files linked by `translationSlug`).
- **Format** (article, video essay script, social derivative).

## Current phase: document only

This phase documents the taxonomy. **No schema migration, no UI changes,
no reclassification of published articles.** Existing frontmatter remains
valid; nothing breaks.

## Optional future field (defer to a later phase)

If — and only if — editorial types start driving UI or filters, add an
optional `editorialType` frontmatter field with fallback:

```yaml
editorialType: "Market Intelligence"   # optional; omit = untyped
```

Backward compatible: articles without the field keep rendering exactly as
today. Do not add the field now.

---
*Owner: Khánh Vy approves any taxonomy change.*