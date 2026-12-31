# SEO log: dubaipergola.com

Twice-weekly runs (Mon and Thu). Newest entry first. Numbers only from real data sources; "no data" means no source was available.

## 2026-12-31 (Thu)

**Health**
- Live site: a manual monitor run got the real site and passed everything (home 200, redirects 301, sitemap with 49 URLs, 51 internal links, unknown URLs 404). The 28 Dec glass room cooling guide is included. No bot-check page in this run (issue #15 stays open because it is intermittent).
- CI, Build for production and Project sync: green (daily sync 28-30 Dec passed). The scheduled monitor is still skipped (`MONITOR_ENABLED` unset). PR #17 is still open.

**Rankings and data**
- No data. SEO Gets: no subscription. OpenSEO: 1 credit, no dubaipergola.com project. No numbers to compare with 28 Dec.

**Competitors (web search, US-based results, rough signal only)**
- dubaipergola.com did not appear in the results for any of the six main keywords.
- window-land.vercel.app (motorised louvre page) publishes an indicative price per sqm, blade rotation and motor rating. It is the only local contractor page seen with a price for this product.
- almada-me.com has an "Automatic Pergola Dubai" page (updated Jan 2026): how the automation works, motorized vs automatic, pricing factors, timeline, FAQs.
- Technal ME's louvered page covers cost, maintenance and smart control in general terms. None of the three pages explains blade direction, the limits of sensors, or what to check in a quotation.

**Changes (this PR): three P1 pages strengthened, no new URLs**
- `/pergolas/louvered-pergolas/`: blade direction and sun path, roof comparison table, price factors, two FAQs. This page was mapped to `louvered pergola price dubai` but had no price section. Corrected the advice to close the blades in wind, which contradicted the motorized page and the wind guide.
- `/pergolas/motorized-pergolas/`: sensor table with limits, when a motor is worth it, price factors and quotation checklist, two FAQs.
- `/pergolas/aluminium-pergolas/`: how to judge quality, aluminium near the sea (QUALICOAT Seaside pre-treatment checked against a trade source), two FAQs.
- New links from these pages to the wind, cost, maintenance and kit guides. No prices or product specifications added.
- Service page layout: wide tables scroll inside the page on phones.
- keyword-mapping.csv: four rows added.

**Next**
1. Mansoor: Search Console, URL Inspection -> "Test live URL", then request indexing for the home, louvered, motorized and aluminium pages.
2. Mansoor: decide whether to publish indicative price ranges. A local competitor does, and we have no approved figures.
3. Mansoor: set repo variable `MONITOR_ENABLED=true`, and connect Search Console data to a readable tool.
4. Next improvement idea: fixed roof, glass roof and car parking pages (price factors, comparison), again without new URLs.

## 2026-12-28 (Mon)

**Health**
- Live site: a manual monitor run got the real site and passed everything: home 200, redirects 301, sitemap with 48 URLs, 50 internal links, unknown URLs 404. The community pages and rooftop guide from 24 Dec are live.
- The bot-check page (issue #15) is **intermittent**: later on 24 Dec, 1 of 7 monitor runs from GitHub got it and the other 6 got the real site. Re-run the monitor before calling the site down. What Googlebot gets is still unconfirmed.
- CI, Build for production and Project sync: green on the last runs (daily sync 24-27 Dec passed). The scheduled monitor is still skipped (`MONITOR_ENABLED` unset). PR #17 (clearer monitor report) is still open.

**Rankings and data**
- No data. SEO Gets: no subscription. OpenSEO: 1 credit, no dubaipergola.com project. No numbers to compare with 24 Dec.

**Competitors (web search, US-based results, rough signal only)**
- dubaipergola.com did not appear in the results for any of the six main keywords.
- Head terms: same mix as before (Technal ME, almada-me.com, Yellow Pages UAE, Danube Home, IKEA UAE, syndicated posts). Several Google Business landing pages of a car parking shade company also show.
- Glass room Dubai: still thin. window-land.vercel.app's Meadows glass room project page is the only contractor page seen. It mentions louvres for shading but has no prices, approvals or cooling advice. One blogspot post covers "climate-controlled glass rooms".

**Changes (this PR)**
- New guide `/guides/glass-room-cooling-dubai/`: roof, glass values (SHGC, U-value), outside shade, seals, AC planning, condensation, fixes for a room that is already hot, questions to ask. No prices, product claims or invented figures. Solar-gain, shading and condensation points checked against the Lawrence Berkeley National Laboratory hot-climate window slides.
- Glass rooms page: new "What affects the price" section and cost FAQ for `glass room price dubai` (no figures), plus a link to the guide. Links also added from the glass room vs pergola and summer comfort guides.
- keyword-mapping.csv: three glass room cooling keywords added.

**Next**
1. Mansoor: Search Console, URL Inspection -> "Test live URL" on the home page, then request indexing for the home, glass rooms and louvered pages.
2. Mansoor: set repo variable `MONITOR_ENABLED=true`.
3. Get Search Console data into a readable tool; until then, priorities are based on content gaps, not on real queries.
4. Next improvement idea: strengthen existing P1 pages (louvered, motorized, aluminium) before adding more guides.

## 2026-12-24 (Thu), second change: community pages (PR #14)

- Reviewed PR #14 before merging. The six `/areas/` pages differ in substance (house styles, garden types, sea air, golf views, privacy), so they are not city-swap doorway pages. Dubai Hills is the only one with real projects from ecopergola.ae (doors, curtain walls and handrails there, no pergolas).
- Corrected before going live: wording that implied past clients or typical projects we cannot prove; Palm page said a wind sensor closes the blades (it opens them, as on the motorized page); Jumeirah Park location and villa-style claims; unverified fixing and automation specifications; a ten-year appearance claim in the wood guide.
- Wide tables in guides now scroll inside the page on phones.
- keyword-mapping.csv: duplicate rows removed, kit, wind and rooftop fixing keywords added.
- **Do not add more community pages without real projects or facts for that community.** Watch these six in Search Console once data is available, and merge any that stay without impressions into `/areas/`.

## 2026-12-24 (Thu)

**Health**
- **The bot-check page did not appear this time.** Two manual monitor runs from GitHub's servers got the real site: home 200, http/www redirects 301, robots.txt with our Sitemap line, sitemap with 39 URLs (same as the build on main), unknown URLs 404. On 17 Dec every URL returned the "reload in 5 seconds" page. We did not change anything, so the cause is unknown and it may come back. This shows what GitHub's servers get, not what Googlebot gets.
- The only failure was a false alarm: `/cdn-cgi/l/email-protection`, a link Cloudflare inserts when it hides email addresses. The monitor now skips `/cdn-cgi/` links.
- CI, Build for production and Project sync: green on the last runs (sync 21-23 Dec: 21 projects, no changes).
- The scheduled monitor is still skipped because `MONITOR_ENABLED` is not set, and this run cannot set repository variables.
- PRs #14 (community pages) and #17 (monitor report) are still open.

**Rankings and data**
- No data. SEO Gets: no subscription. OpenSEO: 1 credit, no dubaipergola.com project. No numbers to compare with 21 Dec.

**Competitors (web search, US-based results, rough signal only)**
- dubaipergola.com did not appear in the results for any of the six main keywords.
- Head terms: same mix as before (Technal ME, almada-me.com, Yellow Pages UAE, Danube Home, IKEA UAE, syndicated posts). almada-me.com also shows a retractable pergola page (not offered by us).
- Glass room Dubai: still thin (wiki, classifieds, blogspot, one contractor project page).
- New: structuralsolutions.ae has a cluster on pergola approvals (roof pergolas, "does a pergola need approval", The Springs NOC). They sell approvals, not pergolas, so they are strong on permits and weak on how the pergola is built and fixed.

**Changes (this PR)**
- New guide `/guides/rooftop-pergola-fixing-waterproofing/`: roof layers, slab anchors vs wall fixing vs ballast, sealing, slab loads, drains, approvals, access, checklist. No prices, product claims or permit promises.
- Rooftop page now links to it instead of the ecopergola.ae guide. Links added from the wind and approval guides.
- Monitor: skip `/cdn-cgi/` links.

**Next**
1. Mansoor: in Search Console, URL Inspection -> "Test live URL" on the home page, to confirm that Google also gets the real site. If it does, request indexing for the main pages.
2. Set repo variable `MONITOR_ENABLED=true` (GitHub Settings -> Secrets and variables -> Actions -> Variables) if the site stays reachable.
3. Done the same day: PR #14 merged and keyword-mapping.csv updated (see the entry above).
4. Next guide idea: glass room cooling (AC, glass choice, ventilation), as glass room results are still thin.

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
