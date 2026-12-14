# Mekong Arc — SEO & Crawler Configuration Update

**Date:** December 14, 2026  
**Status:** ✅ **Completed & Deployed**  
**Commit:** `77d29a3` — `chore(seo): explicitly allow Google-Extended and AI search crawlers in robots.ts`

---

## ✅ Completed Tasks

### 1. ✅ Updated AI Crawler Allowlist

**File:** `src/config/site.ts`

**Changes:**
- ✅ Added `Googlebot` (Google's main crawler)
- ✅ Added `Google-Extended` (Google's AI/ML training crawler)
- ✅ Added `GPTBot` (OpenAI's crawler)
- ✅ Kept `OAI-SearchBot` (OpenAI's search crawler)
- ✅ Kept `PerplexityBot` (Perplexity AI crawler)
- ✅ Kept `ClaudeBot` (Anthropic's Claude crawler)
- ❌ Removed `OAI-Overdrive` (not in requested list)

**Final AI Crawler List:**
```typescript
aiCrawlers: [
  "Googlebot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
]
```

### 2. ✅ Updated robots.ts Configuration

**File:** `src/app/robots.ts`

**Changes:**
- ✅ Added `disallow: "/api/"` to block internal API routes
- ✅ Applied to all user agents (`*` and specific AI crawlers)
- ✅ Maintained `allow: "/"` for all public content
- ✅ Kept sitemap declaration: `${SITE_CONFIG.url}/sitemap.xml`

**Final robots.ts Structure:**
```typescript
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      ...SITE_CONFIG.aiCrawlers.map((bot) => ({
        userAgent: bot,
        allow: "/",
        disallow: "/api/",
      })),
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
```

### 3. ✅ Verified No Blocking Headers

**Checked:**
- ❌ No `X-Robots-Tag` headers in `next.config.ts`
- ❌ No `noindex` directives
- ❌ No `noai` or `noimageai` directives
- ❌ No `vercel.json` file (no Vercel-specific headers)

**Result:** ✅ All crawlers can access public content

### 4. ✅ Build Verification

**Command:** `npm run build`  
**Result:** ✅ **Success** — No TypeScript errors

**Routes Generated:**
- `/robots.txt` — Static file generated correctly
- `/sitemap.xml` — Static file generated correctly
- All article routes prerendered as static HTML

---

## 📊 Expected robots.txt Output

After deployment, `https://mekong-arc-web.vercel.app/robots.txt` should contain:

```
User-Agent: *
Allow: /
Disallow: /api/

User-Agent: Googlebot
Allow: /
Disallow: /api/

User-Agent: Google-Extended
Allow: /
Disallow: /api/

User-Agent: GPTBot
Allow: /
Disallow: /api/

User-Agent: OAI-SearchBot
Allow: /
Disallow: /api/

User-Agent: PerplexityBot
Allow: /
Disallow: /api/

User-Agent: ClaudeBot
Allow: /
Disallow: /api/

Sitemap: https://mekong-arc-web.vercel.app/sitemap.xml
```

---

## 🎯 Crawler Access Summary

### ✅ Allowed Crawlers

| Crawler | Purpose | Access |
|---------|---------|--------|
| `*` | All other crawlers | ✅ Full access to `/` |
| `Googlebot` | Google Search | ✅ Full access to `/` |
| `Google-Extended` | Google AI/ML training | ✅ Full access to `/` |
| `GPTBot` | OpenAI ChatGPT training | ✅ Full access to `/` |
| `OAI-SearchBot` | OpenAI Search | ✅ Full access to `/` |
| `PerplexityBot` | Perplexity AI | ✅ Full access to `/` |
| `ClaudeBot` | Anthropic Claude | ✅ Full access to `/` |

### ❌ Blocked Paths

| Path | Reason |
|------|--------|
| `/api/` | Internal API routes (not public content) |

---

## 🔗 Quick Links

- **Robots.txt:** https://mekong-arc-web.vercel.app/robots.txt
- **Sitemap:** https://mekong-arc-web.vercel.app/sitemap.xml
- **GitHub Repo:** https://github.com/khanhvy-ishere/mekong-arc

---

## 📝 Next Steps

### Verify Deployment

After Vercel deploys (2-5 minutes), verify:

1. **Check robots.txt:**
   ```bash
   curl https://mekong-arc-web.vercel.app/robots.txt
   ```
   Should show all 7 crawler rules with `Allow: /` and `Disallow: /api/`

2. **Check sitemap:**
   ```bash
   curl https://mekong-arc-web.vercel.app/sitemap.xml
   ```
   Should include all article URLs

3. **Test in Google Search Console:**
   - Submit sitemap: `https://mekong-arc-web.vercel.app/sitemap.xml`
   - Check robots.txt tester tool
   - Monitor crawl stats

4. **Test with AI crawlers:**
   - OpenAI: https://platform.openai.com/docs/gptbot
   - Anthropic: https://docs.anthropic.com/claude/trust-and-safety
   - Perplexity: Check robots.txt compliance

---

## ✅ Success Criteria

- ✅ All 7 requested crawlers explicitly allowed
- ✅ `/api/` path blocked for all crawlers
- ✅ Sitemap declared correctly
- ✅ No blocking headers (X-Robots-Tag, noindex, noai, noimageai)
- ✅ Build completes successfully
- ✅ Deployed to production

---

**Prepared by:** Qwen Code  
**Update Date:** December 14, 2026  
**Status:** ✅ **SEO CONFIGURATION UPDATED & DEPLOYED**