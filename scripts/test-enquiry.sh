#!/usr/bin/env bash
# Integration test for public/api/enquiry.php using PHP's built-in server (dry run, no email sent).
# Usage: bash scripts/test-enquiry.sh [docroot=dist]
set -euo pipefail
DOCROOT="${1:-dist}"
TMP="$(mktemp -d)"
PORT=8099
cat > "$TMP/config.php" <<PHP
<?php return ['private_dir' => '$TMP/private', 'min_seconds' => 1, 'max_per_hour' => 4];
PHP
DP_ENQUIRY_CONFIG="$TMP/config.php" DP_ENQUIRY_DRY_RUN=1 php -S 127.0.0.1:$PORT -t "$DOCROOT" >"$TMP/server.log" 2>&1 &
PID=$!; trap 'kill $PID 2>/dev/null; rm -rf "$TMP"' EXIT
sleep 1
URL="http://127.0.0.1:$PORT/api/enquiry.php"
pass=0; fail=0
check() { # name expected_code actual_code body
  if [[ "$2" == "$3" ]]; then echo "PASS $1 ($3)"; pass=$((pass+1)); else echo "FAIL $1: expected $2 got $3 :: $4"; fail=$((fail+1)); fi
}
old=$(( $(date +%s%3N) - 5000 ))
now=$(date +%s%3N)
printf '\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00\xff\xd9' > "$TMP/photo.jpg"
echo "not an image" > "$TMP/fake.jpg"
common=(--form-string name="Test Person" --form-string phone="+971 50 000 0000" --form-string email="test@example.com" --form-string project_type="Glass room" --form-string location="Dubai Hills Estate" --form-string message="Test enquiry from automated test, please ignore." --form-string page="/quote/")

r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' -X GET "$URL"); check "GET rejected" 405 "$r" "$(cat $TMP/b)"
r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' "${common[@]}" --form-string ts="$old" -F "photos[]=@$TMP/photo.jpg;type=image/jpeg" "$URL"); check "valid enquiry with photo" 200 "$r" "$(cat $TMP/b)"
grep -q '"ok":true' "$TMP/b" && ls "$TMP/private/enquiries/"*.json >/dev/null && ls "$TMP/private/uploads/"*.jpg >/dev/null && echo "PASS enquiry + upload stored privately" && pass=$((pass+1))
grep -q 'Reply-To: test@example.com' "$TMP/private/enquiries/"*.eml && grep -q 'Cc: info@ecosmartline.com' "$TMP/private/enquiries/"*.eml && echo "PASS email headers (Reply-To, Cc)" && pass=$((pass+1))
r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' "${common[@]}" --form-string ts="$now" "$URL"); check "too-fast submission blocked" 400 "$r" "$(cat $TMP/b)"
r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' "${common[@]}" --form-string ts="$old" --form-string website="spam" "$URL"); check "honeypot silently accepted" 200 "$r" "$(cat $TMP/b)"
r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' --form-string name="X" --form-string phone="abc" --form-string email="bad" --form-string ts="$old" "$URL"); check "invalid fields rejected" 422 "$r" "$(cat $TMP/b)"
r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' "${common[@]}" --form-string ts="$old" -F "photos[]=@$TMP/fake.jpg;type=image/jpeg" "$URL"); check "non-image upload rejected" 422 "$r" "$(cat $TMP/b)"
r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' -H 'Origin: https://evil.example' "${common[@]}" --form-string ts="$old" "$URL"); check "foreign origin blocked" 403 "$r" "$(cat $TMP/b)"
r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' -H 'Origin: https://dubaipergola.com' "${common[@]}" --form-string ts="$old" "$URL"); check "own origin accepted" 200 "$r" "$(cat $TMP/b)"
r=$(curl -s -o "$TMP/b" -w '%{http_code}' "${common[@]}" --form-string ts="$old" "$URL"); check "non-JS post redirects to thank-you" 303 "$r" ""
for i in 1 2; do r=$(curl -s -o "$TMP/b" -w '%{http_code}' -H 'Accept: application/json' "${common[@]}" --form-string ts="$old" "$URL"); done; check "rate limit after max_per_hour" 429 "$r" "$(cat $TMP/b)"
echo "---- $pass passed, $fail failed"
[[ $fail -eq 0 ]]
