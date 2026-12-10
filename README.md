# dubaipergola.com

Website for **Dubai Pergola**, the pergola, glass room and outdoor living brand of Eco Pergola Technical Services LLC (main site: [ecopergola.ae](https://ecopergola.ae/)).

Static site built with [Astro](https://astro.build) (HTML/CSS, a few kilobytes of JavaScript), plus one PHP endpoint for the enquiry form. Designed for standard cPanel hosting.

## Quick start

```bash
npm ci
npm run dev          # http://localhost:4321
npm run build        # outputs dist/
npm test             # build + SEO/link checks + PHP form tests (needs PHP 8.1+, curl)
```

## Project structure

```
src/
  config/site.ts          business details: name, phone, emails, address, hours, service areas  ← edit contact info here only
  data/services.ts        all 14 service pages (copy, FAQs, related links, illustration settings)
  data/faqs.ts            general FAQs
  data/process.ts         process steps, roof comparison, RAL swatches
  data/photos.ts          approved photo manifest (see "Photos")
  data/schema.ts          Schema.org JSON-LD builders
  content/guides/*.md     guides / blog posts (Markdown)
  content/projects/*.md   projects (draft until details + photos are approved)
  components/             Header, Footer, EnquiryForm, Illustration (original SVG drawings), Visual, FAQ, CTA…
  layouts/Base.astro      <head>, SEO meta, Open Graph, JSON-LD, consent-gated analytics
  pages/                  routes (service pages are generated from data/services.ts)
  scripts/site.ts         menus, scroll reveals, louvre toggle, conversion event tracking
  styles/global.css       design tokens and base styles
public/
  .htaccess               HTTPS + non-www redirect, trailing slashes, security headers, caching, compression
  api/enquiry.php         form handler: validation, spam protection, uploads, email, private JSON backup
  robots.txt, llms.txt, favicons, og-default.png
scripts/
  check-site.mjs          static SEO + link + sitemap checks on dist/ (CI)
  test-enquiry.sh         PHP form integration tests (CI)
  monitor.mjs             live-site SEO & uptime monitor
  import-photos.mjs       downloads approved photos into src/assets/photos/
deploy/
  .cpanel.yml, cpanel-deploy.sh   cPanel deployment with automatic backup
  cron/                           auto-deploy, health check, weekly backup
  enquiry-config.example.php      form settings template (real file lives outside the web root)
.github/workflows/        ci.yml, deploy.yml (build → production branch), seo-monitor.yml
docs/                     competitor research, keyword map, SEO, deployment, automation
```

## Editing content

- **Contact details:** `src/config/site.ts`. WhatsApp and calls use one number.
- **Service page text/FAQs:** `src/data/services.ts`. Each page needs unique copy; don't paste text from ecopergola.ae or ecosmartline.com.
- **New guide:** add `src/content/guides/my-topic.md` with the front matter used by existing guides. Keep `draft: true` until reviewed. Title ≤ 65 chars, description 110–165 chars (the build enforces this).
- **New project:** add `src/content/projects/name.md`; it only gets its own page when `draft: false`. Only real, completed work with approved photos.

## Photos

The site currently uses original line drawings instead of photographs, because no approved photos could be transferred into this environment and we do not show stock or unverified images as company work.

To add photos: place files in `src/assets/photos/`, register each in `src/data/photos.ts` with a descriptive filename, alt text, caption and `ownProject: true|false`. Pages switch from drawing to photo automatically and Astro creates AVIF/WebP sizes. `npm run photos:import` downloads the approved originals listed in the manifest from ecopergola.ae.

## Rules this codebase follows

- No invented statistics, reviews, ratings, certifications, warranties or specifications.
- No doorway / city-swap pages; no keyword stuffing.
- No secrets in Git: analytics IDs are public build variables; form config lives outside the web root.
- Never overwrite production without a backup (the deploy script archives first).

## Documentation

- [docs/competitor-research.md](docs/competitor-research.md)
- [docs/keyword-mapping.md](docs/keyword-mapping.md) and [keyword-mapping.csv](docs/keyword-mapping.csv)
- [docs/SEO.md](docs/SEO.md): audits, structured data, redirects, cannibalisation plan
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): cPanel, SSL, cron, Search Console, Bing, IndexNow, rollback
- [docs/AUTOMATION.md](docs/AUTOMATION.md)
