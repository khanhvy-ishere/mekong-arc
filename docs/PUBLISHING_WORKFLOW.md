# Mekong Arc — Publishing Workflow

## Pipeline (single-owner, AI-assisted)

1. **Research brief** — define the question, hypothesis, and what would
   falsify it. Template: `docs/templates/research-brief.md`.
2. **Evidence & source ledger** — record every load-bearing claim with
   source, classification, and verification status. Template:
   `docs/templates/evidence-ledger.md`. No claim ships without a ledger row.
3. **Drafting** — write VI first (default language), then EN mirror. Both
   must carry identical claims and numbers.
4. **Red team pass** — argue against the piece's own conclusion; check
   competing hypotheses and disconfirming evidence. Template:
   `docs/templates/red-team-review.md`.
5. **Data audit** — re-verify numbers, definitions, and legal citations
   against primary sources. Template: `docs/templates/data-audit.md`.
6. **VI/EN editorial review** — consistency, voice, translation fidelity.
   Template: `docs/templates/vi-en-review.md`.
7. **Legal/copyright review** — verify third-party data licensing, image
   rights, and legal-claim citations against applicable provisions (per
   MA-EOS-001 gate). Every claim's legal status and image rights must be
   recorded in the article dossier before this gate passes.
8. **Founder content approval** — Khánh Vy approves the content itself.
   AI is a research assistant and editorial collaborator, **never an
   autonomous publisher**. Content approval does NOT grant deployment
   permission.
9. **Separate release authorization** — deployment/publishing requires a
   distinct explicit Founder authorization (per MA-GOV-002: content
   approval ≠ release authorization). Owner (or AI acting on explicit
   owner instruction) sets `draft: false`, commits, pushes. Vercel
   deploys from `main`.
10. **Verify & archive** — confirm the published piece renders correctly;
    archive piece code, versions, hashes, sources, approvals, and release
    manifest (per MA-EOS-001).
11. **Corrections & updates** — fix the MDX, bump `lastUpdated` (never the
    original `date`), and note the correction in the piece where material.
    Template: `docs/templates/corrections.md`.

## Draft isolation (enforced in code)

- `draft: true` in frontmatter removes a memo from listings, sitemap,
  search, llms.txt, and — since 2026-12-16 — from direct-slug access
  (`getInsight()` returns null → 404).
- A memo is public only when **neither** the VI nor the EN variant is
  marked draft. Divergent draft statuses = treated as draft (safe default).
- **A draft flag is not confidentiality.** Unpublished confidential
  research must stay outside the public repository and production build —
  draft files are committed to a public GitHub repo. For truly sensitive
  material, keep it in a private document, not in `content/`.

## Information classification (per MA-GOV-001 / MA-SEC-001, 31/12/2026)

- **L0** — public, approved. May be committed and built.
- **L1** — internal (default). Never place in the public repo or build.
- **L2** — project-restricted. Only with explicit project need + provider
  terms.
- **L3** — Founder only. Never shared by default, including with AI
  vendors.
- Never commit secrets, credentials, recovery codes, or partner data not
  explicitly permitted. See `AGENTS.md` hard rules and
  `docs/BUSINESS_READINESS.md`.

## Article frontmatter contract

| Field | Required | Notes |
|-------|----------|-------|
| `title`, `description` | yes | Bilingual pairs per file |
| `date` | yes | **Original publication date — never changed after first publish** |
| `lastUpdated` | yes | Bump on every substantive update |
| `category` | yes | One of the nav verticals |
| `translationSlug` | yes | Links VI ↔ EN |
| `readingTime`, `tldr`, `keyMetrics` | yes | BLUF renders automatically |
| `featured`, `draft`, `tags`, `forwardTo` | optional | Fallbacks in `lib/insights.ts` |

## Derivative formats (templates, not app changes)

- **Video essay scripts** — `docs/templates/video-essay-script.md`; script
  is a content file, published as a page only when the owner decides.
- **Social media derivatives** — `docs/templates/social-derivatives.md`;
  drafted in the ledger-adjacent folder, never auto-posted.

---
*Owner: Khánh Vy. This workflow is the publication and correction authority chain.*