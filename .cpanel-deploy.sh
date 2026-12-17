#!/bin/bash
# Copies the built site from the current directory (a checkout of the `production` branch) to the document root.
#
# Safety rules:
#  - Backs up the current document root before every deploy (keeps the last 10 archives).
#  - Only ever deletes files that a PREVIOUS deploy created (tracked in a manifest), so other content in the
#    document root (addon-domain folders, cgi-bin, .well-known, files you uploaded) is never removed.
#  - Preserves any cPanel-generated PHP handler block from the existing .htaccess.
set -euo pipefail
DEPLOYPATH="${1:?usage: cpanel-deploy.sh /path/to/document/root}"
SRC="$(cd "$(dirname "$0")" && pwd)"
PRIVATE="$HOME/dubaipergola-private"
BACKUPS="$HOME/backups/dubaipergola"
MANIFEST="$PRIVATE/deployed-files.txt"
STAMP="$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUPS" "$DEPLOYPATH" "$PRIVATE"
chmod 700 "$PRIVATE"

# 1) Backup
if [ -n "$(ls -A "$DEPLOYPATH" 2>/dev/null)" ]; then
  tar -czf "$BACKUPS/site-$STAMP.tar.gz" -C "$DEPLOYPATH" --exclude='./.well-known' . 2>/dev/null || true
  ls -1t "$BACKUPS"/site-*.tar.gz 2>/dev/null | tail -n +11 | xargs -r rm -f
fi

# 2) Keep cPanel's PHP handler lines from the live .htaccess, if any
HANDLER=""
if [ -f "$DEPLOYPATH/.htaccess" ]; then
  HANDLER="$(sed -n '/# php -- BEGIN cPanel-generated handler/,/# php -- END cPanel-generated handler/p' "$DEPLOYPATH/.htaccess")"
fi

# 3) Build the new file list
NEW_LIST="$(mktemp)"
( cd "$SRC" && find . -type f ! -path './.git/*' ! -name '.cpanel.yml' ! -name '.cpanel-deploy.sh' | sed 's#^\./##' | sort ) > "$NEW_LIST"

# 4) Copy files (overwrite, never delete here)
( cd "$SRC" && tar -cf - --exclude='./.git' --exclude='./.cpanel.yml' --exclude='./.cpanel-deploy.sh' . ) | ( cd "$DEPLOYPATH" && tar -xf - --no-same-owner --no-overwrite-dir )
if [ -n "$HANDLER" ]; then printf '\n%s\n' "$HANDLER" >> "$DEPLOYPATH/.htaccess"; fi

# 5) Remove files that the previous deploy created but the new build no longer has
if [ -f "$MANIFEST" ]; then
  comm -23 "$MANIFEST" "$NEW_LIST" | while IFS= read -r f; do
    [ -n "$f" ] && [ -f "$DEPLOYPATH/$f" ] && rm -f "$DEPLOYPATH/$f"
  done
  find "$DEPLOYPATH/_astro" -type d -empty -delete 2>/dev/null || true
fi
mv "$NEW_LIST" "$MANIFEST"

# 6) Permissions for files we manage
while IFS= read -r f; do chmod 644 "$DEPLOYPATH/$f" 2>/dev/null || true; done < "$MANIFEST"
find "$DEPLOYPATH" -type d \( -path "$DEPLOYPATH/_astro*" -o -path "$DEPLOYPATH/api" -o -path "$DEPLOYPATH/pergolas*" -o -path "$DEPLOYPATH/guides*" \) -exec chmod 755 {} + 2>/dev/null || true

echo "$(date -Is) deployed $(git -C "$SRC" rev-parse --short HEAD 2>/dev/null || echo unknown) to $DEPLOYPATH" >> "$PRIVATE/deploy.log"
echo "Deploy complete."
