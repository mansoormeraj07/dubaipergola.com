# SEO log: dubaipergola.com

Twice-weekly runs (Mon and Thu). Newest entry first. Numbers only from real data sources; "no data" means no source was available.

## 2026-12-21 (Mon)

**Health**
- CI and Build for production: green on the last main push (20 Dec).
- Project sync: the 20 Dec scheduled run and one push run failed when ecopergola.ae served its bot-check page; PR #21 (merged 20 Dec) now skips with a warning instead. The manual and later push runs passed. No layout change, so no scraper fix needed.
- SEO & uptime monitor: still skipped (`MONITOR_ENABLED` unset) because of the hosting bot check (issue #15, no update). PR #17 (clearer monitor report) and PR #14 (community pages) are still open from other threads.

**Rankings and data**
- No data this run. SEO Gets: no subscription. OpenSEO: 1 credit, no dubaipergola.com project. Search Console not reachable from here. No numbers to compare with 17 Dec.

**Competitors (web search, US-based results, rough signal only)**
- Bioclimatic / louvered and motorized: same mix as before (Technal ME, Alumil, almada-me.com posts, Yellow Pages UAE, syndicated blogspot/boonbac posts). New: Gibus self-supporting pergola listing (archiexpo) and a glass & aluminium contractor site with a motorised louvre pergola service page and a Meadows glass room project page.
- Pergola price per sqm: still mostly retail kits (Danube Home, IKEA UAE), US cost guides and directories. No strong local price page.
- Glass room Dubai: still thin (wiki/blog posts, classified ads, issuu). Our glass room page should do well once Google can crawl the site.
- Topic gap: none of the local results explain wind, rooftop exposure or sandstorms for pergolas, though rooftops are a big part of the market.

**Changes (this PR)**
- New guide `/guides/pergola-wind-and-sandstorms-dubai/`: wind loads (uplift, side load, fatigue), exposed rooftops/open plots/coast, sizing and fixings, roof choice, screens, dust care, a before-storm checklist and questions to ask. No ratings, speeds or product claims.
- Internal links to it from the kit vs custom guide (strength and wind section) and the maintenance guide.
- Did not edit services.ts or keyword-mapping.csv to avoid conflicts with open PR #14.

**Next**
1. Mansoor: issue #15 (hosting bot check) is still the biggest blocker. Until Google and Bing can fetch the pages, new content cannot rank.
2. Merge or close PR #14 so the keyword map (pergola kit, wind rows) and community pages can move on.
3. Next guide idea: rooftop pergola fixing and waterproofing for apartments/penthouses (building approval angle), linking from the rooftop page.
4. Get Search Console data into a readable tool (SEO Gets subscription or an OpenSEO project linked to GSC).

## 2026-12-17 (Thu)

**Health**
- CI and Build for production: last runs on main green (14 Dec).
- Project sync: failed once on 15 Dec ("listing page 1: 0 projects", issue #13), passed again on 16 Dec with no layout change, so it was a transient fetch problem, not a scraper bug. Closed #13; the workflow now closes the issue by itself after the next successful sync.
- SEO & uptime monitor: the schedule is skipped because the repo variable `MONITOR_ENABLED` is not set. A manual run showed that **GitHub's servers do not get the website at all**: every URL (home, sitemap, a made-up URL, http and www) returns HTTP 200 with a small "reload in 5 seconds" bot-check page instead of the site. There is no `cf-mitigated` header, so this looks like bot protection at the hosting server (behind Cloudflare), not a Cloudflare challenge. robots.txt is Cloudflare's managed version (content signals + AI-crawler blocks) and is missing our `Sitemap:` line, because the origin part was replaced by the bot-check page. This also explains why Bing could not verify by file earlier. Issue #15 tracks it.
- The monitor job used to pass even when checks failed (`| tee` hid the exit code); fixed. It now prints what the server sent, and treats AI-crawler-only `Disallow: /` groups as a note, not a failure.

**Rankings and data**
- No data this run. SEO Gets: no subscription. OpenSEO: 1 credit and no dubaipergola.com project (adding one is an account change, not done). Search Console is verified for Mansoor's Google account but is not reachable from here.

**Competitors (web search, US-based results, so only a rough signal)**
- Head terms (pergola dubai, aluminium/motorized/louvered pergola dubai, pergola price dubai) show directories (Yellow Pages UAE), manufacturer pages (Technal Middle East, Alumil), almada-me.com blog posts ("Aluminium Pergola Dubai: 7 Stunning Design Ideas for 2026"), and **retail pergola kits** (Danube Home, IKEA UAE). Many results are low-quality syndicated posts (issuu, blogspot, slideshare).
- Gap found: for price searches, boxed kits with price tags compete with installers. We had no page that explains kit vs made-to-measure.
- Glass room dubai: mostly thin blog posts and one classified ad; our glass room page should be competitive once crawlable.

**Changes (this PR)**
- New guide `/guides/pergola-kit-or-custom-pergola/` (kit vs custom: fit, wind, heat, water, fixing, approvals, when a kit is enough). No prices, no brand names.
- Cost guide links to it and gets an `updated` date.
- Monitor diagnostics and exit-code fix; sync workflow auto-closes its issue on success.
- Open PR #14 (community pages, wooden vs aluminium guide, sitemap/schema fixes, from another thread) left as is for its own thread.

**Next**
1. Mansoor: fix the bot check (see issue #15). In Search Console, URL Inspection → "Test live URL" on the home page; if Google also sees the bot-check page, it must be turned off for this domain (hosting panel security / bot protection, or Imunify360 / LiteSpeed reCAPTCHA in cPanel) before any SEO work can count. Also decide whether to keep Cloudflare's AI-crawler block in robots.txt (it stops ChatGPT/Claude/Perplexity from reading and citing the site).
2. After the fix: set repo variable `MONITOR_ENABLED=true`, re-run the monitor.
3. Add `pergola kit dubai` / `readymade pergola dubai` rows to keyword-mapping.csv after PR #14 merges (left out to avoid a conflict).
4. Get Search Console data into a tool this run can read (SEO Gets subscription, or an OpenSEO project for dubaipergola.com linked to GSC), so the next runs can report clicks, impressions and positions.
