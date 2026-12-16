# Mekong Arc — Business Readiness & Editorial Independence

> **Status: DOCUMENTATION ONLY.** Nothing in this file is implemented.
> No payments, paywalls, authentication, subscriptions, CRM, dashboards,
> new databases, or commercial infrastructure exist or may be added
> without explicit owner approval and business validation.

## Current state (verified 2026-12-16)

| Capability | Status | Detail |
|------------|--------|--------|
| Free public research | ✅ Live | All memos + directory public, static site |
| Newsletter | ⚠️ **Unverified for production** | `NEXT_PUBLIC_SUBSTACK_URL` not set in local `.env`. Local build shows "Substack chưa cấu hình" fallback. **Cannot inspect Vercel env vars from this workspace** — production status is unknown. Code path works (conditional rendering). **Owner action:** verify on Vercel dashboard whether the env var is set in production. |
| Analytics | ✅ Live | Vercel Analytics + Speed Insights |
| Citation/attribution | ✅ Live | Citation buttons, llms.txt, JSON-LD |
| Correction channel | ✅ Live | "Suggest Update" mailto per fund; correction templates in docs/templates/ |
| Premium/paid anything | ❌ Not built | Static architecture cannot enforce paywalls client-side; defer entirely |

## Potential future revenue streams (document only — do not build)

1. **Commissioned research** — custom deep-dives for institutions.
2. **Industry reports** — paid annual/quarterly market reports.
3. **Premium market intelligence** — deeper data, filters, exports.
4. **Institutional subscriptions** — recurring research access.
5. **Sponsorships** — clearly disclosed, never editorial.
6. **Professional ecosystem services** — advisory, data verification.

Each requires business validation (audience demand, pricing, delivery
capacity) before any code. Do not introduce speculative abstractions now.

## Editorial independence principles (binding, apply immediately)

These principles cost nothing to uphold and protect the brand's core
asset — credibility:

1. **Sponsorship cannot purchase research conclusions.** Sponsors fund
   distribution, not findings. Any sponsorship gets a visible disclosure
   (future `SponsorDisclosure` component when needed).
2. **Paid directory inclusion cannot purchase favorable rankings.** The
   directory ranks by fit and verification status, never by payment.
   Fund data corrections follow evidence, not commercial relationships.
3. **Commissioned research must disclose material conflicts when
   published.** If a client commissioned the question, say so on the page.
4. **Third-party data must respect licensing and redistribution
   restrictions.** Cite sources; never republish licensed datasets
   (e.g., PitchBook exports) beyond fair attribution.

## Established practices vs. aspirational standards

| Practice | Status |
|----------|--------|
| Multi-source verification, 4-layer epistemic labels | **Established** — enforced in content today |
| Evidence ledger per piece | **New (this phase)** — template exists; apply from next piece |
| Red team pass before publication | **New (this phase)** — template exists; owner to adopt |
| Sponsorship disclosure workflow | **Aspirational** — no sponsored content yet |
| Paid tier / subscriptions | **Aspirational** — not validated, not built |

## Owner actions (cannot be done by AI)

- [ ] Set `NEXT_PUBLIC_SUBSTACK_URL` in Vercel env vars (or decide to
      keep email-request fallback)
- [ ] Verify `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` is set in Vercel
- [ ] Approve proposed public editorial-standards copy (Phase 2 §7)
- [ ] Decide Phase 3 scope