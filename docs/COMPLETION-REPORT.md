# dubaipergola.com: completion report (Phases 1–4)

Date: 10 December 2026. Phases 5–7 (deployment, search engines, server cron) are prepared but **not executed**, because cPanel, DNS, Google and Bing access have not been provided yet.

## 1. Competitors researched

Named: 800pergola.com, palmiyeglobal.com, shadepulse.ae, pergolarooms.ae.
Additional: almada-me.com, makfold.ae, modernshade.ae, creativevisionglobal.com, glassroomdubai.com, plus glass-room and pergola sites found in search (ahmadaluminium.ae, glassglowrooms.ae, fourseason.ae, elegantrooms.ae, royalroseglassrooms.com, swiftrooms.ae, nooralsahra.ae, hbinteriors.ae, shadingoasis.com and others), and manufacturers Technal, Alumil, Gibus.
Own sites reviewed: ecopergola.ae, ecosmartline.com.
Details: `docs/competitor-research.md`.

**Not available:** traffic, rankings, backlinks, keyword volumes and Google Maps data (the OpenSEO account had 1 credit; no other SEO data source). Nothing was estimated.

## 2. Keywords researched

79 keywords in 18 clusters, each mapped to one target page with intent, priority and overlap with ecopergola.ae / ecosmartline.com (`docs/keyword-mapping.csv`, `docs/keyword-mapping.md`). Three are on HOLD (retractable, sliding-roof, wooden pergolas) because those products are not confirmed as offered.

## 3. Pages developed (35)

- Home
- Pergola systems hub + 6: aluminium, louvered/bioclimatic, motorized/automatic, fixed & slatted, glass roof, custom
- Glass & aluminium hub + 2: aluminium glass rooms, sliding glass enclosures
- Applications hub + 6: villa, garden, rooftop & terrace, poolside, restaurant & hotel, car parking
- Pergola finder (interactive), Our process, FAQ, About, Projects, Guides index + 5 guides, Contact, Request a quote, Thank you (noindex), Privacy policy, Terms, 404
- Project detail template (pages appear only for approved projects)

Consolidations to avoid thin/duplicate pages: bioclimatic is covered with louvered (same product), automatic with motorized, outdoor/aluminium glass rooms on one page, rooftop + terrace on one page. Retractable and sliding-roof pergolas are not built until confirmed.

## 4. Technologies

Astro 7 static site generation, hand-written CSS (no framework), ~5 KB of vanilla TypeScript, self-hosted variable fonts (Fraunces + Manrope), PHP 8.1+ form handler, Apache `.htaccess`, GitHub Actions, cPanel Git Version Control + cron. No CMS, database or third-party plugins.

## 5. SEO implementation

Unique titles/descriptions, self-canonicals, XML sitemap, robots.txt, clean trailing-slash URLs, breadcrumbs, Open Graph/Twitter cards, one H1 per page, internal linking between related services and guides, descriptive SVG titles/alt text, Schema.org (Organization, WebSite, LocalBusiness with only published facts, Service, BreadcrumbList, FAQPage, Article, HowTo, CollectionPage), 404 page, noindex only on thank-you/404, HTTPS + non-www 301 in one hop, llms.txt for AI discovery, consent-gated GA4/GTM/Clarity with conversion events. Audit and cannibalisation plan: `docs/SEO.md`.

## 6. GitHub

- Repository: https://github.com/mansoormeraj07/dubaipergola.com
- Branch: `claude/project-thread-lmsvrt`
- Latest commit: see the branch (first build commit `fc75c36`). The repository had no commits and no `main` branch before this work.

## 7. Testing results (local)

| Test | Result |
|---|---|
| Static SEO/link checks (`scripts/check-site.mjs`) | 35 pages, 0 errors (titles, descriptions, canonicals, H1, JSON-LD, links, sitemap ↔ pages, robots) |
| Lighthouse mobile | 98–99 performance, 100 accessibility, 100 best practices, 100 SEO on 5 representative pages; CLS 0.000 |
| Responsive | 33 pages × 360/768/1280 px: no horizontal overflow, no console errors |
| Interactions | Mobile menu, submenus, Escape, desktop dropdowns, louvre toggle, pergola finder, quote type preselect, form validation: all pass |
| WhatsApp / call / email links | `wa.me/971553399107` with prefilled text (per page and from the form), `tel:+971553399107`, `mailto:info@ecopergola.ae?cc=info@ecosmartline.com`: pass |
| Form handler (PHP) | 12/12: valid submission with photo, private storage, Reply-To/Cc headers, too-fast block, honeypot, invalid fields, fake image, foreign origin, own origin, non-JS redirect, rate limit |
| Deploy script | Simulated: backup created, other folders untouched, stale files removed, cPanel PHP handler preserved |

**Not tested yet (needs the live server):** real email delivery and spam-folder placement, `.htaccess` on the actual Apache/LiteSpeed server, SSL, redirects, cron jobs, Lighthouse on production with compression.

## 8. Pending cPanel requirements

1. cPanel login (or a session where you share the screen).
2. Confirm the document root for dubaipergola.com and that the domain is added to this cPanel account.
3. PHP 8.1+ with `fileinfo` and `mbstring` for the domain.
4. A sender mailbox/forwarder `website@dubaipergola.com` (or another address this server may send from).
5. AutoSSL for dubaipergola.com and www.
6. Approval to create the Git Version Control clone and the three cron jobs in `docs/DEPLOYMENT.md` §7.

## 9. Pending Google / Bing access

1. Google Search Console access (to add a Domain property) and approval to add one DNS **TXT** record (no change to MX/SPF).
2. Bing Webmaster Tools access (can import from Search Console).
3. GA4 measurement ID and Microsoft Clarity project ID (and GTM container ID only if you use GTM).
4. Optional: approval to create an IndexNow key.

## 10. Exact next steps for Mansoor

1. Approve creating the `main` branch from this work (or review the branch first). Merging to `main` builds the `production` branch automatically.
2. Confirm or correct: (a) showing the Al Quoz address and "a brand of Eco Pergola Technical Services LLC" on this site; (b) whether retractable / sliding-roof pergolas are offered; (c) which photos from ecopergola.ae (or your own files) are approved, and which are your own projects.
3. Allow the hosts `ecopergola.ae` and `www.ecosmartline.com` in this project's cloud environment (Project settings → environment) so photos can be imported, or send the photos directly.
4. Provide cPanel access (§8), then Google/Bing access and analytics IDs (§9).
5. Optional: top up OpenSEO credits so real keyword volumes and competitor metrics can be added (about 80 keywords in one metrics call).
