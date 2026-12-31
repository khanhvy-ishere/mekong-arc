# Mekong Arc — AGENTS.md (AI Collaboration Contract)

This file governs how AI assistants (Qwen Code, Cloud agents, etc.) work
on the Mekong Arc repository.

## Identity & authority

- **Owner:** Khánh Vy — product owner, final publication and correction
  authority, sole approver for scope changes.
- **AI role:** research assistant and editorial collaborator. AI never
  publishes, deploys, or corrects public content autonomously.
- **Approval separation (MA-GOV-002):** Founder content approval is
  distinct from release authorization. Do not treat an approved draft or
  policy as deployment permission. Deployment is not currently authorized.

## Information classification (MA-GOV-001 / MA-SEC-001)

- **L0** public approved · **L1** internal (default) · **L2** project-
  restricted · **L3** Founder only.
- Never place L1–L3 content in the public repository or production build.
  Draft flags are not confidentiality; keep sensitive material outside
  `content/` entirely.

## Hard rules

1. **Read before write.** Inspect `git status` and diffs before any edit;
   never overwrite, revert, or stash user work.
2. **No new npm packages** without explicit owner approval.
3. **Bilingual by default.** User-facing copy ships VI + EN; content lives
   in `content/insights/vi|en/*.mdx` linked by `translationSlug`.
4. **MDX safety.** No raw `<` or `>` before numbers in MDX prose (use
   HTML entities or rephrase); MDX is strict.
5. **Preserve architecture.** Next.js 15 App Router + static JSON + MDX.
   No databases, no CMS, no speculative abstractions.
6. **Verification honesty.** Never claim a check passed without running
   it; report failed or skipped checks explicitly.
7. **No fabricated data.** Every number in content or docs traces to a
   source (see docs/RESEARCH_STANDARD.md and evidence ledger templates).
8. **Sensitive content.** Warn the owner before generating content that
   should not be copied to public AI platforms (credentials, private
   config, unreleased research). Draft files in this public repo are NOT
   confidential storage.
9. **Commits & deploys** only on explicit owner instruction. Commit
   messages follow conventional commits (`feat|fix|docs|chore(scope): …`).

## Project map

| Area | Location |
|------|----------|
| App routes | `src/app/` (App Router) |
| Components | `src/components/` (+ `mdx/` for MDX-embeddable) |
| Content pipeline | `src/lib/insights.ts` (MDX + frontmatter + draft gate) |
| Directory data | `src/data/vc-directory.json` + `src/lib/directory.ts` |
| Site config | `src/config/site.ts` (`SITE_CONFIG`) |
| i18n | `src/lib/i18n.ts` (`useUiLang`, nav, category labels) |
| MDX registry | `src/mdx-components.tsx` |
| Editorial docs | `docs/` (VOICE, RESEARCH_STANDARD, CONTENT_TYPES, PUBLISHING_WORKFLOW) |
| Templates | `docs/templates/` |

## Editorial docs are law

Before writing or reviewing content, read `docs/VOICE.md` and
`docs/RESEARCH_STANDARD.md`. Before publishing anything, follow
`docs/PUBLISHING_WORKFLOW.md`.

## Build expectations

- `npm run build` must pass with 0 TypeScript errors before any commit.
- Pre-existing ESLint warnings in `CommandPalette.tsx` are known and
  accepted; do not "fix" unrelated files to silence them.

## Token efficiency

- **Targeted reads:** read only the file/section you need; do not dump
  entire files into context when a grep or offset read suffices.
- **Minimal edits:** prefer surgical `edit` over full-file rewrites;
  batch independent edits in parallel.
- **No redundant scans/builds:** do not re-run a build or re-scan files
  already verified in the same session unless a change invalidates the
  prior result.
- **Concise reports:** summarize outcomes in tables/lists; do not repeat
  audit findings, file contents, or prior messages verbatim.