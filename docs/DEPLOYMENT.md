# Deployment: GitHub → cPanel → dubaipergola.com

Nothing here has been run on the server yet: cPanel access was not available. Each step says what to check first. **Do not change DNS or email records** (MX, SPF, DKIM, DMARC) as part of deployment.

> **2026-12-14 change:** the server no longer keeps a git clone. `deploy/cron/auto-deploy.sh` reads the `production` SHA with `git ls-remote`, downloads that snapshot from codeload.github.com, refuses builds over 80 MB or without `index.html`, then runs `.cpanel-deploy.sh`. Reason: the hosting quota is 1 GB and an 848 MB clone (old image-heavy builds in branch history) filled it and blanked the homepage. Section 3 (cPanel Git Version Control) is no longer needed.

## 0. Architecture

```
main branch ──(push)──► GitHub Actions "Build for production"
                          npm ci → astro build → SEO checks → form tests
                          └─► force-pushes the built site to the `production` branch
                                          │
cPanel Git Version Control (clone of `production`)
   ├─ manual: "Update from Remote" + "Deploy HEAD Commit"  (.cpanel.yml)
   └─ automatic: cron every 10 min → deploy/cron/auto-deploy.sh
                                          │
                       .cpanel-deploy.sh: backup → copy → remove stale files we created
                                          ▼
                              ~/public_html  (document root)
```

Why this design: cPanel servers usually have no Node.js build tools, so the site is built on GitHub and cPanel only receives plain files. No FTP passwords or SSH keys are stored in GitHub. Deployment and SEO monitoring are separate (§9).

## 1. Inspect the hosting first

In cPanel, note:

1. **Domains** → document root of dubaipergola.com (confirmed 2026-12-14: primary domain, `~/public_html`, cPanel user `dubaipergolacom`). If it ever differs from `~/public_html`, update `DEPLOYPATH` in `deploy/.cpanel.yml` and in the cron commands below.
2. **Git Version Control** present? (Most cPanel versions ≥ 82 have it.)
3. **MultiPHP Manager** → PHP version for the domain. Needs **PHP 8.1+** (8.2/8.3 recommended) with `fileinfo` and `mbstring` (Select PHP Version → Extensions).
4. **Terminal** or SSH access available? (Not required, but makes cron testing easier.)
5. **Email Accounts**: whether `website@dubaipergola.com` exists (used as the sender of form emails).
6. **SSL/TLS Status**: AutoSSL state for dubaipergola.com and www.dubaipergola.com.
7. Whatever is currently in the document root. The deploy script backs it up automatically, but look first.

## 2. Make the `production` branch exist

1. Merge the pull request into `main` (or push to `main`). The **Build for production** workflow runs and creates the `production` branch.
2. Check: GitHub → Actions → "Build for production" is green, and the `production` branch contains `index.html` and `.cpanel.yml`.

If the repository is private, cPanel needs read access: create a **deploy key** (cPanel → SSH Access → Generate key, then GitHub → repo Settings → Deploy keys → add the public key, read-only) and clone with the SSH URL `git@github.com:mansoormeraj07/dubaipergola.com.git`. The repository is currently public, so HTTPS cloning works without a key.

## 3. Clone in cPanel

cPanel → **Git Version Control** → Create:
- Clone URL: `https://github.com/mansoormeraj07/dubaipergola.com.git`
- Repository path: `/home/<user>/repositories/dubaipergola.com`
- After creating: Manage → Pull or Deploy → set branch to **production** → Update from Remote → **Deploy HEAD Commit**.

The deploy runs `.cpanel-deploy.sh`, which:
1. archives the current document root to `~/backups/dubaipergola/site-<timestamp>.tar.gz` (keeps 10);
2. copies the new files (never uses `rsync --delete`);
3. removes only files that a previous deploy created and the new build no longer has (manifest in `~/dubaipergola-private/deployed-files.txt`), so other content in the document root is never touched;
4. keeps any cPanel-generated PHP handler block from the existing `.htaccess`;
5. logs to `~/dubaipergola-private/deploy.log`.

## 4. Enquiry form configuration

```bash
mkdir -p ~/dubaipergola-private && chmod 700 ~/dubaipergola-private
```
Create `~/dubaipergola-private/enquiry-config.php` from `deploy/enquiry-config.example.php` (in the `main` branch) using cPanel File Manager, then set permissions to 600. Defaults already send to `info@ecopergola.ae` with Cc `info@ecosmartline.com`.

Sender address: create the mailbox or forwarder `website@dubaipergola.com` in cPanel → Email Accounts (or change `from` to an existing address on a domain this server sends for). Using a From address on another domain (e.g. ecopergola.ae) would likely fail SPF/DMARC.

Test: submit the form on the live site with "TEST" in the message. Check both inboxes **and spam folders**. Every enquiry is also saved as JSON in `~/dubaipergola-private/enquiries/` even if email fails; failed sends create a `.unsent` marker that the health cron reports.

## 5. SSL, HTTPS and canonical host

1. cPanel → SSL/TLS Status → run AutoSSL for `dubaipergola.com` and `www.dubaipergola.com`. Wait for green padlocks.
2. Only then rely on `.htaccess`, which 301-redirects `http://` and `www.` to `https://dubaipergola.com/` in one hop and sends HSTS (1 year, no preload).
3. cPanel → Domains → "Force HTTPS Redirect" may stay off (the `.htaccess` handles it); turning it on as well is harmless.
4. Verify:
   ```bash
   curl -sI http://dubaipergola.com/ | head -3          # 301 → https://dubaipergola.com/
   curl -sI https://www.dubaipergola.com/ | head -3     # 301 → https://dubaipergola.com/
   curl -sI https://dubaipergola.com/ | grep -iE 'strict|content-security|x-content'
   ```

## 6. Caching, compression, permissions, logs

- Caching and Brotli/GZIP rules are in `public/.htaccess` (hashed assets `/_astro/*` cached 1 year, HTML revalidated).
- Files 644, directories 755 (set by the deploy script). `~/dubaipergola-private` is 700 and outside the web root.
- PHP errors go to `error_log` in the document root and `api/`; the health cron rotates them past 5 MB.
- If the site sits behind Cloudflare later, keep SSL mode **Full (strict)** to avoid redirect loops.

## 7. Cron jobs (cPanel → Cron Jobs)

Set "Cron Email" to an address you read. Scripts only print when something needs attention. Replace `<user>` with the cPanel username. Times are server time.

| Purpose | Schedule | Command |
|---|---|---|
| Auto-deploy from GitHub | every 10 min `*/10 * * * *` | `/bin/bash /home/<user>/repositories/dubaipergola.com/deploy/cron/auto-deploy.sh` ¹ |
| Daily health + log rotation | `15 6 * * *` | `/bin/bash /home/<user>/dubaipergola-scripts/health.sh` |
| Weekly backup (8 kept) | `30 2 * * 0` | `/bin/bash /home/<user>/dubaipergola-scripts/backup.sh` |

¹ The `production` branch contains only the built site, not `deploy/cron/`. Copy the three scripts from `main` once:
```bash
mkdir -p ~/dubaipergola-scripts
# Download from GitHub (main branch) into ~/dubaipergola-scripts/ using File Manager or:
for f in auto-deploy.sh health.sh backup.sh; do
  curl -fsSL "https://raw.githubusercontent.com/mansoormeraj07/dubaipergola.com/main/deploy/cron/$f" -o ~/dubaipergola-scripts/$f
done
chmod 700 ~/dubaipergola-scripts/*.sh
```
and use `/home/<user>/dubaipergola-scripts/auto-deploy.sh` in the first row. If the document root is not `~/public_html`, prefix commands with `DEPLOYPATH=/home/<user>/<docroot>`.

Also enable cPanel's own **Backup** / JetBackup schedule if your host provides it; our weekly archive is an extra copy, stored in the same account, so download one occasionally.

## 8. Search engines (needs your approval and access)

**Google Search Console** (preferred: Domain property)
1. search.google.com/search-console → Add property → Domain → `dubaipergola.com`.
2. Google shows a TXT record `google-site-verification=...`. **Send it to us or add it yourself** in cPanel → Zone Editor → Add TXT record on `dubaipergola.com`. This adds a record; it does not change MX/SPF.
3. Verify, then Sitemaps → submit `https://dubaipergola.com/sitemap-index.xml`.
4. URL Inspection → request indexing for `/`, `/pergolas/`, `/glass-aluminium/glass-rooms/`, `/pergolas/louvered-pergolas/`.
5. Never treat the site as verified or indexed until Search Console says so.

**Bing Webmaster Tools**
1. bing.com/webmasters → Import from Google Search Console (fastest), or add the site and verify with a CNAME/TXT or the `PUBLIC_BING_SITE_VERIFICATION` meta tag.
2. Submit the sitemap.

**IndexNow** (Bing and others)
1. Generate a key (any 32-char hex), save it as `public/<key>.txt` containing the key, commit and deploy.
2. After each deploy with new/changed URLs:
   ```bash
   curl -s -H 'Content-Type: application/json' https://api.indexnow.org/indexnow -d '{"host":"dubaipergola.com","key":"<key>","keyLocation":"https://dubaipergola.com/<key>.txt","urlList":["https://dubaipergola.com/"]}'
   ```

## 9. Analytics

Add IDs as **GitHub repository variables** (Settings → Secrets and variables → Actions → Variables): `PUBLIC_GA4_ID`, `PUBLIC_GTM_ID` (optional), `PUBLIC_CLARITY_ID`, `PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_BING_SITE_VERIFICATION`. They are public IDs, not secrets. The next build includes them; scripts load only after visitor consent.

## 10. Rollback

- Quick: cPanel Git Version Control → Manage → choose an earlier commit on `production` → Deploy. Or locally `git push -f origin <older-production-sha>:production`.
- Full restore: extract a `~/backups/dubaipergola/site-*.tar.gz` archive into the document root.

## 11. Local development

```bash
npm ci
npm run dev        # http://localhost:4321
npm test           # build + SEO checks + PHP form tests (needs PHP 8.1+ and curl)
```
