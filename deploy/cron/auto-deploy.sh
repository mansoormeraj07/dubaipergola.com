#!/bin/bash
# cPanel cron: pull the `production` branch and deploy when it changed. Safe to run every 10 minutes.
# Requires the repository to be cloned once at $REPO (cPanel > Git Version Control, branch: production).
set -euo pipefail
REPO="${REPO:-$HOME/repositories/dubaipergola.com}"
DEPLOYPATH="${DEPLOYPATH:-$HOME/dubaipergola.com}"
LOCK="$HOME/dubaipergola-private/deploy.lock"
exec 9>"$LOCK"; flock -n 9 || exit 0
cd "$REPO"
git fetch -q origin production
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/production)" ]; then
  git reset -q --hard origin/production
  /bin/bash .cpanel-deploy.sh "$DEPLOYPATH"
fi
