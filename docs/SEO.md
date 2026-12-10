# SEO documentation and audit

## 1. Pre-development audit (10 Dec 2026)

| Check | Result |
|---|---|
| Repository | Empty (no commits, no default branch). Nothing to migrate or redirect. |
| Live domain | https://dubaipergola.com/ did not respond to an automated request for robots.txt at the time of the audit ("robots.txt unreachable"). No indexable site was detected. This sandbox's network policy also blocks direct requests to the domain, so HTTP status, DNS and SSL could not be inspected directly. |
| Existing URLs to preserve | None known. If the domain previously hosted a site, check Search Console "Pages" after verification and add 301s to `public/.htaccess` (section 4). |
| Indexing status | Unknown until Search Console is verified. Not claimed. |
| Backlinks | Not available (no data source). |

## 2. Post-development audit (local build, 10 Dec 2026)

Automated with `scripts/check-site.mjs` (runs in CI) and Lighthouse 12 (mobile emulation, local preview server without compression):

| Area | Result |
|---|---|
| Pages built | 35 (33 indexable + `/thank-you/` and 404, both `noindex`) |
| Titles | Unique on every page, ≤ 65 characters |
| Meta descriptions | Unique, 110–165 characters (404 excluded) |
| Canonicals | Absolute, self-referencing, trailing slash, match the sitemap exactly |
| H1 | Exactly one per page |
| Robots meta | `index, follow, max-image-preview:large` on indexable pages; `noindex, follow` only on thank-you and 404 |
| Sitemap | `sitemap-index.xml` → `sitemap-0.xml`, 33 URLs, every URL built and indexable, no noindex pages |
| robots.txt | Allows everything except `/api/` and `/thank-you/`; references the sitemap; does not block CSS/JS |
| Internal links | 0 broken; all with trailing slash |
| Structured data | Valid JSON on every page (see §5) |
| Images | All `<img>` have alt; SVG drawings have `role="img"` + `<title>` |
| Lighthouse (mobile) | Home 98 / 100 / 100 / 100; louvered 98/100/100/100; guide 98/100/100/100; contact 99/100/100/100; rooftop 98/100/100/100 (Performance / Accessibility / Best practices / SEO). CLS 0.000, TBT 0 ms |
| Responsive | No horizontal overflow on any page at 360, 768 and 1280 px; no console errors |

Re-run any time: `npm test` (build + checks + form tests). For the live site: `npm run monitor`.

## 3. URL structure

```
/                                   home
/pergolas/                          hub
/pergolas/{aluminium|louvered|motorized|fixed-roof|glass-roof|custom}-pergolas/
/glass-aluminium/                   hub
/glass-aluminium/{glass-rooms|sliding-glass-enclosures}/
/applications/                      hub
/applications/{villa|garden|rooftop-terrace|poolside|restaurant-hotel|car-parking}-pergolas/
/pergola-finder/  /process/  /faq/  /about/  /contact/  /quote/
/guides/  /guides/{slug}/
/projects/  /projects/{slug}/      (detail pages only for approved projects)
/privacy-policy/  /terms/
```

Lowercase, hyphenated, trailing slash, three levels maximum. `.htaccess` enforces HTTPS + non-www in a single 301, strips `index.html`, and adds trailing slashes.

## 4. Redirect strategy

- Canonical host: `https://dubaipergola.com` (non-www). `http://` and `www.` 301 to it in one hop.
- Future URL changes: add `RewriteRule ^old/?$ /new/ [R=301,L]` lines in the marked section of `public/.htaccess`. Never delete a URL without a redirect.
- Pagination: not needed yet (5 guides). If guides exceed ~20, paginate `/guides/page/2/` with self-canonicals (not canonical to page 1).

## 5. Structured data

| Type | Where | Notes |
|---|---|---|
| Organization | every page | `parentOrganization` = Eco Pergola Technical Services LLC (ecopergola.ae) |
| WebSite | every page | |
| HomeAndConstructionBusiness (LocalBusiness) | home, contact | Only fields published on ecopergola.ae: Al Quoz Industrial Area 3, P.O. Box 390774, Mon–Sat 08:00–18:00, phone, email. No geo coordinates, ratings or reviews. |
| Service | each service page | provider → Organization, areaServed Dubai / UAE |
| BreadcrumbList | every inner page | matches visible breadcrumbs |
| FAQPage | home, FAQ, service pages | Visible on-page Q&A only. Google currently shows FAQ rich results mainly for authoritative government/health sites, so expect no rich result; markup is kept because it is accurate and harmless. |
| Article | guides | author/publisher = organisation (no invented author names) |
| HowTo | /process/ | |
| CollectionPage | hub pages | |

Validate after deploy: https://search.google.com/test/rich-results and https://validator.schema.org.

**Owner decision needed:** the same Al Quoz address appears on ecopergola.ae. If dubaipergola.com should be marketed as a separate brand without the address, remove `localBusiness()` from `src/pages/index.astro` and `src/pages/contact.astro` and the address lines in the footer/contact/about pages. Do **not** create a separate Google Business Profile for Dubai Pergola at the same address without checking Google's guidelines.

## 6. Cannibalisation plan across the three domains

ecopergola.ae already ranks-oriented for "pergola dubai" and has 6 pergola sub-pages and 11 guides; ecosmartline.com has pergola and glass-room pages. Measures taken:

1. **Unique content only.** No text was copied from either site. dubaipergola.com is written around choosing and living with outdoor structures (applications, finder, comfort, colour, lighting), not around the company's full service catalogue.
2. **Different page set.** Application pages (villa, garden, rooftop, pool, restaurant, car parking) and tools do not exist on ecopergola.ae.
3. **No competing guides.** Topics where ecopergola.ae has a guide are answered briefly in FAQs only.
4. **Transparent relationship.** Footer, About and Organization schema state that Dubai Pergola is a brand of Eco Pergola Technical Services LLC and link to both sister sites. This is honest and avoids looking like a doorway network.
5. **Monitor after launch.** In Search Console for both domains, watch queries where both sites appear for the same term. If one page consistently loses, either differentiate it further or consolidate and 301.

## 7. Image SEO

- Current: original SVG line drawings (no stock photos, no unverified projects). Each has a descriptive `<title>`.
- Photo pipeline: put approved photos in `src/assets/photos/`, register them in `src/data/photos.ts` with descriptive filename, alt text, caption and `ownProject` (true only for the company's own work). Astro generates AVIF/WebP at 480/800/1200/1600 px with lazy loading. Hero image loads eagerly with `fetchpriority="high"`.
- `scripts/import-photos.mjs` downloads approved originals from ecopergola.ae (needs normal internet access).

## 8. Search engines and AI discovery

- `PUBLIC_GOOGLE_SITE_VERIFICATION` / `PUBLIC_BING_SITE_VERIFICATION` env vars add verification meta tags if you prefer HTML-tag verification. **Recommended:** Google Domain property via DNS TXT (see DEPLOYMENT.md §7).
- IndexNow (Bing, Yandex, Seznam, Naver): after deploy, add a key file `public/<key>.txt` and submit changed URLs. Steps in DEPLOYMENT.md §8.
- `public/llms.txt` lists the site's key pages for AI assistants. Content is plain, factual and crawlable (static HTML, no JS needed), which is what AI search tools rely on.

## 9. Analytics and conversion events

Nothing loads until real IDs are set as build-time variables (`PUBLIC_GA4_ID`, `PUBLIC_GTM_ID`, `PUBLIC_CLARITY_ID`) **and** the visitor accepts the consent banner. Events sent: `whatsapp_click`, `call_click`, `email_click`, `form_start`, `generate_lead` (form success), `finder_complete`, `louvre_toggle`. Mark `generate_lead`, `whatsapp_click` and `call_click` as key events in GA4.

## 10. Ongoing checklist

- Monthly: Search Console coverage + queries; compare with ecopergola.ae for overlap.
- Quarterly: refresh one guide, add one new guide (human-reviewed), add approved project photos.
- After any URL change: add a 301, run `npm test`, then `npm run monitor` after deploy.
