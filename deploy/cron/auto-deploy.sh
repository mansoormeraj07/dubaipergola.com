#!/bin/bash
# cPanel cron: deploy the `production` branch when it changes. Safe to run every 10 minutes.
# Downloads a snapshot tarball of production (no git clone on the server: the branch history once held
# 400+ MB of images and a clone filled the 1 GB hosting quota on 2026-12-14).
set -euo pipefail
DEPLOYPATH="${DEPLOYPATH:-$HOME/public_html}"
PRIVATE="$HOME/dubaipergola-private"
REPO_URL="https://github.com/mansoormeraj07/dubaipergola.com"
MAX_MB="${MAX_MB:-80}"
mkdir -p "$PRIVATE" "$HOME/tmp"
exec 9>"$PRIVATE/deploy.lock"; flock -n 9 || exit 0

SHA="$(git ls-remote "$REPO_URL.git" refs/heads/production | cut -f1)"
[ -n "$SHA" ] || { echo "ATTENTION: could not read the production branch from GitHub"; exit 1; }
if [ "$SHA" = "$(cat "$PRIVATE/deployed-sha" 2>/dev/null || true)" ] && [ -f "$PRIVATE/deployed-files.txt" ]; then exit 0; fi

TMP="$(mktemp -d "$HOME/tmp/dubaipergola-deploy.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT
curl -fsSL "https://codeload.github.com/mansoormeraj07/dubaipergola.com/tar.gz/$SHA" | tar -xz -C "$TMP" --strip-components=1

SIZE_MB="$(du -sm "$TMP" | cut -f1)"
if [ "$SIZE_MB" -gt "$MAX_MB" ]; then echo "ATTENTION: production build is ${SIZE_MB} MB (limit ${MAX_MB} MB); not deploying $SHA"; exit 1; fi
if [ ! -s "$TMP/index.html" ]; then echo "ATTENTION: production $SHA has no index.html; not deploying"; exit 1; fi

/bin/bash "$TMP/.cpanel-deploy.sh" "$DEPLOYPATH"
chmod 750 "$DEPLOYPATH"  # web server needs group access to the document root
echo "$SHA" > "$PRIVATE/deployed-sha"
echo "$(date -Is) source sha $SHA (${SIZE_MB} MB)" >> "$PRIVATE/deploy.log"
