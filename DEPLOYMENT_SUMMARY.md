# Mekong Arc — Deployment Summary

**Date:** December 14, 2026  
**Status:** ✅ **All systems operational**  
**Production:** https://mekong-arc-web.vercel.app

---

## ✅ Completed Tasks

### 1. SEA-Vietnam Funding H1 2026 Article — **LIVE**

**URL:** https://mekong-arc-web.vercel.app/insights/sea-vietnam-funding-h1-2026

#### Article Details
- **Languages:** Vietnamese (default) + English (`?lang=en`)
- **Category:** Market Map
- **Featured:** Yes
- **Reading Time:** 7 minutes

#### Content Highlights
- Analysis of DealStreetAsia – DATA VANTAGE & Kickstart Ventures H1 2026 report
- **Key Findings:**
  - SEA equity funding: $7.25B across 217 deals (62% from DayOne's $4.5B Series C)
  - Vietnam: 9 deals totaling $82M (1.1% of regional capital)
  - Series A bottleneck: median deal size dropped from $11.6M → $8.0M
  - Agentic AI surged to #2 sector (33 deals, $295M)
  - Zero new unicorns minted in H1 2026

#### Components Used
- ✅ `<VerificationBox>` — Fact-checking callouts with claim vs. ground truth
- ✅ `<AnalystTake>` — Structured analysis (execution speed, GTM wedge, key risk)
- ✅ `<RelatedSolution>` — Directory CTA

#### Files
- `content/insights/en/sea-vietnam-funding-h1-2026.mdx`
- `content/insights/vi/sea-vietnam-funding-h1-2026.mdx`

---

### 2. Critical Bug Fix — MDX Component Registration

**Issue:** Article was returning HTTP 500 on production despite successful local builds.

**Root Cause:** Custom MDX components (`VerificationBox`, `AnalystTake`) were registered in `src/mdx-components.tsx` but not imported into `src/app/insights/[slug]/page.tsx`. The page was creating an incomplete component registry.

**Fix:** Updated `page.tsx` to import and spread the central `mdxComponents` registry.

**Commit:** `9a8e436` — `fix(insights): register VerificationBox and AnalystTake components in page.tsx`

```typescript
// Changed from:
import { headingComponents } from "@/mdx-components";
const mdxComponents = {
  ...headingComponents,
  table: MdxTable,
  RelatedSolution,
  NewsWireItem,
};

// To:
import { headingComponents, mdxComponents } from "@/mdx-components";
const pageMdxComponents = {
  ...mdxComponents, // Now includes VerificationBox, AnalystTake, etc.
  table: MdxTable,
  RelatedSolution,
  NewsWireItem,
};
```

---

### 3. Build System Fix — Turbopack Disabled

**Issue:** Vercel builds failing with font resolution errors when using `--turbopack` flag.

**Root Cause:** Turbopack couldn't resolve `@vercel/turbopack-next/internal/font/google/font` for JetBrains Mono font imports on Vercel's build machine.

**Fix:** Removed `--turbopack` from `package.json` build scripts.

**Commit:** `215653f` — `chore: disable turbopack for stable Vercel builds`

---

## ✅ Verification Checklist

### Production Health
- ✅ Homepage (`/`): HTTP 200
- ✅ Insights index (`/insights`): HTTP 200
- ✅ New article (`/insights/sea-vietnam-funding-h1-2026`): HTTP 200
- ✅ Existing articles: All returning HTTP 200
- ✅ Sitemap includes new article (3 references: canonical, vi, en)
- ✅ Language toggle works (`?lang=en` / `?lang=vi`)

### Build System
- ✅ Local build completes successfully (`npm run build`)
- ✅ Static generation includes all article routes
- ✅ No TypeScript or lint errors
- ✅ Vercel auto-deploy triggered by git push

### Content Quality
- ✅ All custom components render correctly (VerificationBox, AnalystTake, RelatedSolution)
- ✅ Bilingual content (VI + EN) with proper translation links
- ✅ SEO metadata (title, description, OG tags, JSON-LD)
- ✅ Primary source attribution to Google Drive PDF report

---

## 📊 Git History

### Recent Commits (main branch)
```
9a8e436 (HEAD -> main, origin/main) fix(insights): register VerificationBox and AnalystTake components in page.tsx
b977035 feat(insights): add SEA-Vietnam funding H1 2026 article (EN+VI, no chart for testing)
2cbd26c Revert "feat(insights): add SEA & Vietnam H1/2026 funding analysis with interactive chart"
47beb8b chore: force Vercel rebuild
215653f chore: disable turbopack for stable Vercel builds
```

---

## 🚫 Known Issues / Deferred Work

### SeaH12026Chart Interactive Component — **NOT DEPLOYED**

The interactive chart component (`SeaH12026Chart.tsx`) was part of the original spec but was **intentionally excluded** from this deployment to isolate the root cause of the 500 errors.

**Next Steps (if needed):**
1. Create `src/components/mdx/SeaH12026Chart.tsx` with 4 switchable datasets
2. Register in `src/mdx-components.tsx`
3. Test locally with article containing `<SeaH12026Chart/>`
4. Deploy and verify on production

**Current Status:** Articles are live and functional **without** the chart component. The chart can be added later as an enhancement.

---

## 🎯 Success Metrics

### Deployment Timeline
- **Initial failure:** Article returned 500 on production
- **Root cause identified:** Missing component registration in page.tsx
- **Fix deployed:** ~15 minutes from diagnosis to production fix
- **Verification:** All routes returning 200, components rendering correctly

### Quality Assurance
- ✅ Zero production errors
- ✅ All existing articles unaffected
- ✅ Build system stable (no Turbopack issues)
- ✅ SEO and metadata complete

---

## 📝 Lessons Learned

1. **Always use the central MDX component registry** (`src/mdx-components.tsx`) instead of creating local component objects in page routes
2. **Build success ≠ runtime success** — test with all custom components before deploying
3. **Check Vercel production URL** after deployment, not just local build
4. **Digest errors** (like `2792135789`) in Vercel indicate streaming/rendering failures from missing component registration
5. **Isolate variables** when debugging — removing the chart component helped identify the real issue (component registration)

---

## 🔗 Quick Links

- **Production:** https://mekong-arc-web.vercel.app
- **New Article (VI):** https://mekong-arc-web.vercel.app/insights/sea-vietnam-funding-h1-2026
- **New Article (EN):** https://mekong-arc-web.vercel.app/insights/sea-vietnam-funding-h1-2026?lang=en
- **Source Report:** [DealStreetAsia – DATA VANTAGE & Kickstart Ventures H1 2026 (Google Drive PDF)](https://drive.google.com/file/d/1jvHCfBEHf1SZa8_rfbREDyEUsSQsyxxM/view)
- **GitHub Repo:** https://github.com/khanhvy-ishere/mekong-arc

---

**Prepared by:** Qwen Code  
**Deployment Date:** December 14, 2026  
**Status:** ✅ **All systems operational**