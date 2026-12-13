# Mekong Arc — Venture Intelligence

Canonical bilingual (VI/EN) research & data hub for Vietnam and Southeast Asia venture capital.

🌐 **Production:** https://mekong-arc-web.vercel.app

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · MDX content (`content/insights/vi|en`) · Static JSON dataset (`src/data/vc-directory.json`)

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (must pass with 0 errors)
```

## Deploy

```bash
npx vercel --prod --yes
```

## GEO / SEO endpoints

- `/llms.txt`, `/llms-full.txt` — Markdown export for LLM crawlers
- `/sitemap.xml`, `/robots.txt` — auto-generated, AI crawlers explicitly allowed
- JSON-LD: `AnalysisNewsArticle` on memos, `Dataset` + `ItemList` on `/directory`

Site URL is configured once in `src/config/site.ts` (`SITE_CONFIG.url`) and flows into sitemap, robots, llms endpoints, JSON-LD, and citation buttons.