#!/bin/bash
# cPanel cron: daily server-side checks. Prints only when something needs attention,
# so cPanel's cron email (MAILTO) only arrives when there is a problem.
PRIVATE="$HOME/dubaipergola-private"
DEPLOYPATH="${DEPLOYPATH:-$HOME/dubaipergola.com}"
unsent=$(find "$PRIVATE/enquiries" -name '*.unsent' -mtime -2 2>/dev/null | wc -l)
[ "$unsent" -gt 0 ] && echo "ATTENTION: $unsent enquiry email(s) failed to send in the last 48h. Records are in $PRIVATE/enquiries/ (.json files)."
code=$(curl -s -o /dev/null -w '%{http_code}' https://dubaipergola.com/)
[ "$code" != "200" ] && echo "ATTENTION: https://dubaipergola.com/ returned HTTP $code"
sm=$(curl -s -o /dev/null -w '%{http_code}' https://dubaipergola.com/sitemap-index.xml)
[ "$sm" != "200" ] && echo "ATTENTION: sitemap returned HTTP $sm"
[ -f "$DEPLOYPATH/index.html" ] || echo "ATTENTION: $DEPLOYPATH/index.html is missing"
# Rotate the PHP error log and deploy log when they grow past 5 MB (keep 3)
for log in "$DEPLOYPATH/error_log" "$DEPLOYPATH/api/error_log" "$PRIVATE/deploy.log"; do
  if [ -f "$log" ] && [ "$(stat -c%s "$log")" -gt 5242880 ]; then
    for i in 2 1; do [ -f "$log.$i.gz" ] && mv "$log.$i.gz" "$log.$((i+1)).gz"; done
    gzip -c "$log" > "$log.1.gz" && : > "$log"
  fi
done
# Remove rate-limit files older than 2 days and enquiry uploads older than 180 days
find "$PRIVATE/ratelimit" -type f -mtime +2 -delete 2>/dev/null
find "$PRIVATE/uploads" -type f -mtime +180 -delete 2>/dev/null
exit 0
