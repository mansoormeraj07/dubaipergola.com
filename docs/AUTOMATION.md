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
