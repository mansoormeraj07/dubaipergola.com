#!/bin/bash
# cPanel cron: weekly archive of the live site and private enquiry data. Keeps 8 weeks.
set -euo pipefail
DEPLOYPATH="${DEPLOYPATH:-$HOME/dubaipergola.com}"
BACKUPS="$HOME/backups/dubaipergola"
mkdir -p "$BACKUPS"
STAMP="$(date +%Y%m%d)"
tar -czf "$BACKUPS/weekly-$STAMP.tar.gz" -C "$HOME" "$(basename "$DEPLOYPATH")" dubaipergola-private 2>/dev/null
chmod 600 "$BACKUPS/weekly-$STAMP.tar.gz"
ls -1t "$BACKUPS"/weekly-*.tar.gz | tail -n +9 | xargs -r rm -f
