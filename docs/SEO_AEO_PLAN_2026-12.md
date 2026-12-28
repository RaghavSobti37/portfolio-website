# BluePolaroid SEO & AEO plan — December 2026

Data pulled on 28 Dec 2026 from Google Search Console (domain property), Microsoft Clarity,
Google Analytics and live Bing searches.

## Where things stand

**Google, last 3 months:** 15 clicks · 591 impressions · 2.5% CTR · average position 14.8.

**Google AI features (AI Overviews / AI Mode), last 3 months:** 4 clicks · 77 impressions.

**Clarity, last 30 days:** 194 sessions (155 people), 40 from Google, 3 from Bing, 4 from Instagram.
31 seconds active time, 1.27 pages per visit. LCP 2.6 s and INP 240 ms both "needs improvement".

**Indexing:** 57 pages indexed, only 3 not indexed (all intentional redirects). Sitemap read 27 Dec,
40 pages, no errors. All search and AI crawlers (Googlebot, Bingbot, GPTBot, OAI-SearchBot,
PerplexityBot, ClaudeBot) get a 200 on the home page, `/coding` and `/llms.txt`.

### What actually earns visibility

| Page | Clicks | Impr. | Pos. | Status now |
|---|---|---|---|---|
| `/` | 4 | 227 | 7.8 | live |
| `/services/music-video-director-mumbai` | 4 | 56 | 8.8 | **301 → /work since 24 Dec** |
| `/services/ai-film-production` | 3 | 28 | 24.2 | **301 → /work** |
| `/services/freelance-video-editor` | 2 | 82 | 10.1 | **301 → /work** |
| `/services/camera-crew-india` | 1 | 84 | 38.2 | **301 → /work** |
| `/services/event-concert-videographer-mumbai` | 1 | 16 | 41.2 | **301 → /work** |
| `/gallery` | 0 | 46 | 8.3 | canonical → /work |
| `/index.html` | 0 | 29 | 16.8 | **duplicate of /** |
| `/coding` + all `/coding/services/*` | 0 | 5 | — | live, indexed, not ranking yet |

The same film pages are the ones Google's AI features quote.

**Top searches:** "raj sobti" (228 impr., 0 clicks, pos 8.7), "camera crew hire", "blue polaroid",
"video crew india", camera-operator queries. **No web-design search shows the site yet.**

**Bing:** #2 and #3 for "Raghav Raj Sobti". Not in the top 10 for "freelance website designer Mumbai",
"website designer and developer Mumbai", "Next.js developer freelance India",
"hire freelance web developer India", "music video director Mumbai" or "bluepolaroid".

## Why

1. **The pages that ranked were switched off.** Commit `2c1495a` (24 Dec) archived the film service
   pages and 301'd them to `/work`. Those URLs held ~70% of all clicks and nearly all AI-feature
   appearances. A 301 to a general gallery does not pass that relevance on, so this traffic will fade.
2. **The web-design pages are new** (moved to `/coding/services` on 10 Dec) and compete in crowded
   searches. They are indexed but have almost no authority or outside links yet.
3. **City pages are near copies.** `website-designer-pune` vs `website-designer-jaipur` share ~87% of
   their text. Google treats sets like this as doorway pages and can discount the whole group.
4. **No measurement on the landing pages.** The static `/coding/services/*` pages carry no Clarity and no
   Google Analytics, and GA4 (`G-2F58657NRP`) is not installed anywhere, so the pages built to win search
   can't show what visitors do.
5. **AEO depends on being cited elsewhere.** On-site AEO is already strong (llms.txt, FAQ/Service/Person
   schema, answer-first copy). What's missing is third-party mentions (directories, profiles, articles)
   that ChatGPT, Perplexity and AI Overviews use to decide who to recommend.

## Plan

### Phase 1 — on-site fixes (done in this change)
- [x] Install GA4 `G-2F58657NRP` site-wide, loaded after the page so it doesn't slow first paint.
- [x] Add GA4 + Clarity to every static `/coding/services/*` page.
- [x] 301 `/index.html` → `/` to end the duplicate.
- [x] Put the name first in the home page title, so name searches ("raj sobti", 228 impr., 0 clicks)
      see a result that is clearly about the person.

### Phase 2 — needs your decision
- [x] **Film pages — decided 28 Dec 2026: keep archived.** The film service pages stay 301'd to `/work`
      so the site stays web-design first. Expect their Google and AI-feature traffic to fade over the
      coming weeks; growth has to come from the `/coding` pages and the off-site work in Phase 3.
- [x] **City pages — done 28 Dec 2026.** Kept Delhi, Bengaluru, Pune and Hyderabad (plus Mumbai and the
      country pages). Chennai, Kolkata, Ahmedabad, Jaipur, Surat, Lucknow, Indore, Chandigarh, Kochi and
      Bhubaneswar now 301 to `/coding/services/best-website-designer-developer-india`, and are out of the
      sitemap, footer and llms.txt. Their data stays in `scripts/build-service-pages.mjs`; add a city back to
      `LIVE_CITIES` once it has real local content.

### Phase 3 — off-site (you, in your accounts)
- [ ] **Bing Webmaster Tools:** add the site with "Import from Google Search Console" (one click), then
      submit the sitemap. Bing feeds ChatGPT search and Copilot.
- [ ] **Search Console:** remove the `robots.txt` entry from Sitemaps (it shows "1 error").
- [ ] **Google Business Profile** as a service-area business (Mumbai, website design). This is the
      biggest single lever for "website designer Mumbai" and for AI answers about local providers.
- [ ] **Profiles that AI engines read:** Clutch, GoodFirms, DesignRush, Behance, Dribbble, Contra, Upwork.
      Same name, same one-line description, link to `/coding`.
- [ ] **Client credit links:** ask each client (TSC, Shrim, Destiny, House of Kalaa, Kishor Bhamare,
      Dattadham, Gau GanGa) for a "Website by BluePolaroid" footer link to `/coding`.
- [ ] **One case study a month** on LinkedIn (and on the site at `/coding/work/<id>`): problem, what you
      built, a number. These are what AI answers quote.

### Phase 4 — speed (next)
- [x] Carousel loads only the three visible screenshots first (high priority on the centre one), then
      looks two ahead after 1.2 s, instead of all nine (~1 MB) at once.
- [ ] Re-check LCP in Clarity after a week; if still over 2.5 s, look at font loading next.

### Navigation (done 28 Dec 2026)
- [x] "Film portfolio" and "Website portfolio" are highlighted pills in every nav (film side, `/coding`,
      and the static service pages), each going to its home page: `/` and `/coding`.

## How to check progress
- Search Console → Performance, filter Page contains `/coding`: impressions should start appearing
  within 2–6 weeks.
- Search Console → Performance → Generative AI features: watch which pages get quoted.
- GA4 → Reports → Acquisition → Traffic acquisition, and Clarity → Dashboard → Referrers.
- Re-run the Bing searches above monthly.

## Site structure change (28 Dec 2026)

- bluepolaroid.com `/` is now the website portfolio (rags.dev design). The film portfolio moved to `/film`.
- `/coding` and `/dev` 301 to `/`; `/dev/work` 301s to `/coding/work`. `/coding/work` and `/coding/services/*` keep their addresses.
- Sitemap lists `/film` instead of `/coding`. The static home fallback carries the web content; `/film` has its own fallback.
- After deploy: in Search Console, inspect `/` and `/film` and request indexing.
