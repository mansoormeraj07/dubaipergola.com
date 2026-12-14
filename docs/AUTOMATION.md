# Automation

Two separate systems, configured independently so a failure in one never blocks the other.

## A. Deployment automation (changes → live site)

| Step | Where | File |
|---|---|---|
| Test every pull request | GitHub Actions | `.github/workflows/ci.yml` (build, SEO checks, PHP form tests) |
| Build on merge to `main`, publish to `production` branch | GitHub Actions | `.github/workflows/deploy.yml` |
| Pull `production` and deploy with backup | cPanel cron, every 10 min | `deploy/cron/auto-deploy.sh` → `.cpanel-deploy.sh` |
| Manual deploy / rollback | cPanel Git Version Control | `deploy/.cpanel.yml` |

A failed build never reaches `production`, because the publish step runs only after the checks pass.

## B. Monitoring (live site health)

| Check | Where | Schedule | File |
|---|---|---|---|
| Uptime, HTTPS/www redirects, robots.txt, sitemap, every sitemap URL (200, canonical, no accidental noindex, title, description), broken internal links, soft-404 | GitHub Actions | every 6 hours, once `MONITOR_ENABLED=true` repo variable is set | `.github/workflows/seo-monitor.yml` → `scripts/monitor.mjs` |
| Failed enquiry emails, homepage/sitemap reachability, log rotation, cleanup of old rate-limit files and uploads (>180 days) | cPanel cron | daily | `deploy/cron/health.sh` |
| Weekly archive of site + enquiry data (8 kept) | cPanel cron | weekly | `deploy/cron/backup.sh` |

Problems found by the GitHub monitor open (or update) an issue labelled `monitor`; GitHub emails the repository owner. cPanel cron emails only when a script prints a problem.

## C. Content publishing

There is **no automatic content generation or publishing**. New guides are Markdown files in `src/content/guides/`. Set `draft: true` while writing; a person reviews and sets `draft: false`; merging to `main` publishes. To schedule a post, merge it on the day you want it live.

## D. What was deliberately not automated

- No cron that rewrites pages or meta tags.
- No automatic IndexNow pings (manual command in DEPLOYMENT.md §8 until a key is approved).
- No third-party uptime service (would need an account); the GitHub monitor covers it at no cost.

## Project sync from ecopergola.ae

`.github/workflows/sync-projects.yml` runs `scripts/sync-ecopergola.mjs` every day at 05:30 Dubai time (and on demand from the Actions tab).
It reads https://ecopergola.ae/projects, keeps the projects that fit this site and downloads up to 8 photos each:

- **Pergola projects**: service Pergolas, Louvers or Skylights & domes, or any project whose published scope mentions pergolas, gazebos, glass rooms or louvres.
- **Glass and aluminium projects**: service Doors and windows or Glass partitions.
- Curtain walls, cladding, handrails, metal works and showers stay on ecopergola.ae only (the Projects page links there).

Output: `src/data/eco-projects.json` and `src/assets/projects/<slug>/NN.webp`. Pages: `/projects/`, `/projects/<slug>/` and a "Recent projects" block on matching service pages.
If anything changed, the workflow commits to `main` and starts the production build. If ecopergola.ae can't be read, the run fails and the site keeps its current projects.
To add or change a project, publish it on ecopergola.ae; it appears here after the next run.
