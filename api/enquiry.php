<?php
/**
 * dubaipergola.com enquiry handler (PHP 8.1+, works on standard cPanel hosting).
 *
 * - Validates and sanitises input, rejects spam (honeypot, timing, rate limit, origin check, link flood).
 * - Accepts up to 3 photos (JPEG/PNG/WebP/HEIC, 8 MB each), verified by MIME sniffing.
 * - Emails the enquiry to the configured recipients with photos attached.
 * - Saves every valid enquiry as JSON in a PRIVATE folder outside the web root, so no lead is lost if email fails.
 *
 * Configuration lives OUTSIDE the web root. See deploy/enquiry-config.example.php and docs/DEPLOYMENT.md.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

// ---------------------------------------------------------------- configuration
$defaults = [
    'to'            => 'info@ecopergola.ae',
    'cc'            => 'info@ecosmartline.com',   // set to '' to disable
    'from'          => 'website@dubaipergola.com', // must be a mailbox/domain this server may send for (SPF)
    'from_name'     => 'Dubai Pergola website',
    'subject'       => 'New enquiry from dubaipergola.com',
    'allowed_hosts' => ['dubaipergola.com', 'www.dubaipergola.com'],
    'private_dir'   => dirname(__DIR__, 2) . '/dubaipergola-private', // outside public_html
    'min_seconds'   => 3,
    'max_per_hour'  => 5,
    'max_files'     => 3,
    'max_file_mb'   => 8,
];
$configFile = getenv('DP_ENQUIRY_CONFIG') ?: dirname(__DIR__, 2) . '/dubaipergola-private/enquiry-config.php';
$cfg = $defaults;
if (is_readable($configFile)) {
    $loaded = require $configFile;
    if (is_array($loaded)) $cfg = array_merge($defaults, $loaded);
}

function respond(int $code, array $body): never {
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
function wantsJson(): bool {
    return str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');
}
function clean(string $v, int $max): string {
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    $v = preg_replace('/[^\P{C}\n\t]/u', '', $v) ?? '';   // strip control chars except newline/tab
    return mb_substr(trim($v), 0, $max);
}
function oneLine(string $v): string { return trim(preg_replace('/\s+/', ' ', $v) ?? ''); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// Same-origin check (browsers send Origin on POST). Missing Origin is allowed for old clients.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = parse_url($origin, PHP_URL_HOST) ?: '';
    if (!in_array($host, $cfg['allowed_hosts'], true)) respond(403, ['ok' => false, 'error' => 'Request not allowed.']);
}

// Honeypot: real people never see or fill this field. Pretend success to bots.
if (!empty($_POST['website'])) respond(200, ['ok' => true]);

// Timing token set by the page script.
$ts = (int)($_POST['ts'] ?? 0);
$nowMs = (int)(microtime(true) * 1000);
if ($ts <= 0 || ($nowMs - $ts) < $cfg['min_seconds'] * 1000 || ($nowMs - $ts) > 86400 * 1000) {
    respond(400, ['ok' => false, 'error' => 'Please wait a moment and try again, or contact us on WhatsApp.']);
}

// Private storage (outside web root)
$private = rtrim($cfg['private_dir'], '/');
foreach (["$private", "$private/enquiries", "$private/uploads", "$private/ratelimit"] as $dir) {
    if (!is_dir($dir)) @mkdir($dir, 0700, true);
}

// Rate limit per IP (hashed, never stored in clear).
$ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '0') . '|dp');
$rlFile = "$private/ratelimit/$ipHash.json";
$hits = [];
if (is_readable($rlFile)) $hits = json_decode((string)file_get_contents($rlFile), true) ?: [];
$hits = array_values(array_filter($hits, fn($t) => $t > time() - 3600));
if (count($hits) >= $cfg['max_per_hour']) respond(429, ['ok' => false, 'error' => 'Too many enquiries from this connection. Please contact us on WhatsApp.']);

// ---------------------------------------------------------------- validation
$f = [
    'name'         => oneLine(clean((string)($_POST['name'] ?? ''), 100)),
    'phone'        => oneLine(clean((string)($_POST['phone'] ?? ''), 30)),
    'email'        => oneLine(clean((string)($_POST['email'] ?? ''), 150)),
    'project_type' => oneLine(clean((string)($_POST['project_type'] ?? ''), 120)),
    'location'     => oneLine(clean((string)($_POST['location'] ?? ''), 120)),
    'message'      => clean((string)($_POST['message'] ?? ''), 3000),
    'page'         => oneLine(clean((string)($_POST['page'] ?? ''), 200)),
];
$errors = [];
if (mb_strlen($f['name']) < 2) $errors[] = 'name';
if (!preg_match('/^[+0-9()\s\-]{7,30}$/', $f['phone'])) $errors[] = 'phone';
if (!filter_var($f['email'], FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if ($f['project_type'] === '') $errors[] = 'project type';
if ($f['location'] === '') $errors[] = 'location';
if (mb_strlen($f['message']) < 10) $errors[] = 'project description';
if ($errors) respond(422, ['ok' => false, 'error' => 'Please check: ' . implode(', ', $errors) . '.']);
if (preg_match_all('~https?://~i', $f['message']) > 2) respond(422, ['ok' => false, 'error' => 'Please remove links from your message.']);

// ---------------------------------------------------------------- uploads
$allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/heic' => 'heic', 'image/heif' => 'heif'];
$files = [];
if (!empty($_FILES['photos']) && is_array($_FILES['photos']['name'])) {
    $count = count($_FILES['photos']['name']);
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    for ($i = 0; $i < $count; $i++) {
        $err = $_FILES['photos']['error'][$i];
        if ($err === UPLOAD_ERR_NO_FILE) continue;
        if (count($files) >= $cfg['max_files']) respond(422, ['ok' => false, 'error' => 'Please attach up to ' . $cfg['max_files'] . ' photos.']);
        if ($err !== UPLOAD_ERR_OK) respond(422, ['ok' => false, 'error' => 'One of the photos could not be uploaded. Please try a smaller file.']);
        $tmp = $_FILES['photos']['tmp_name'][$i];
        if (!is_uploaded_file($tmp)) continue;
        if (filesize($tmp) > $cfg['max_file_mb'] * 1024 * 1024) respond(422, ['ok' => false, 'error' => 'Each photo must be under ' . $cfg['max_file_mb'] . ' MB.']);
        $mime = $finfo->file($tmp) ?: '';
        if (!isset($allowed[$mime])) respond(422, ['ok' => false, 'error' => 'Photos must be JPEG, PNG, WebP or HEIC.']);
        $files[] = ['tmp' => $tmp, 'mime' => $mime, 'ext' => $allowed[$mime]];
    }
}

// ---------------------------------------------------------------- store
$id = gmdate('Ymd-His') . '-' . bin2hex(random_bytes(4));
$saved = [];
foreach ($files as $n => $file) {
    $dest = "$private/uploads/$id-" . ($n + 1) . '.' . $file['ext'];
    if (move_uploaded_file($file['tmp'], $dest)) { @chmod($dest, 0600); $saved[] = $dest; }
}
$record = $f + ['id' => $id, 'received_utc' => gmdate('c'), 'photos' => array_map('basename', $saved), 'ip_hash' => $ipHash];
@file_put_contents("$private/enquiries/$id.json", json_encode($record, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), LOCK_EX);
$hits[] = time();
@file_put_contents($rlFile, json_encode($hits), LOCK_EX);

// ---------------------------------------------------------------- email
$lines = [
    'New enquiry from dubaipergola.com',
    str_repeat('-', 40),
    'Name:          ' . $f['name'],
    'Phone:         ' . $f['phone'],
    'WhatsApp link: https://wa.me/' . preg_replace('/\D/', '', $f['phone']),
    'Email:         ' . $f['email'],
    'Project type:  ' . $f['project_type'],
    'Location:      ' . $f['location'],
    'Sent from:     ' . $f['page'],
    'Photos:        ' . count($saved),
    'Reference:     ' . $id,
    '',
    'Message:',
    $f['message'],
];
$text = implode("\n", $lines);
$subject = $cfg['subject'] . ' - ' . $f['project_type'] . ' (' . $f['location'] . ')';
$encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$boundary = 'dp_' . bin2hex(random_bytes(12));
$fromName = '=?UTF-8?B?' . base64_encode($cfg['from_name']) . '?=';
$headers = [
    'From: ' . $fromName . ' <' . $cfg['from'] . '>',
    'Reply-To: ' . $f['email'],
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
    'X-Mailer: dubaipergola-enquiry',
];
if (!empty($cfg['cc'])) $headers[] = 'Cc: ' . $cfg['cc'];
$body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n";
foreach ($saved as $path) {
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($path) ?: 'application/octet-stream';
    $body .= "--$boundary\r\nContent-Type: $mime; name=\"" . basename($path) . "\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"" . basename($path) . "\"\r\n\r\n" . chunk_split(base64_encode((string)file_get_contents($path))) . "\r\n";
}
$body .= "--$boundary--";

$sent = false;
if (getenv('DP_ENQUIRY_DRY_RUN') !== '1') {
    $sent = @mail($cfg['to'], $encSubject, $body, implode("\r\n", $headers), '-f' . $cfg['from']);
} else {
    $sent = true;
    @file_put_contents("$private/enquiries/$id.eml", implode("\r\n", $headers) . "\r\nTo: {$cfg['to']}\r\nSubject: $encSubject\r\n\r\n" . $body);
}
if (!$sent) {
    error_log("[dubaipergola] mail() failed for enquiry $id; saved to $private/enquiries/$id.json");
    // The enquiry is saved, so the visitor still gets a success message; the cron health check reports unsent enquiries.
    @touch("$private/enquiries/$id.unsent");
}

if (!wantsJson()) { header('Location: /thank-you/', true, 303); exit; }
respond(200, ['ok' => true, 'id' => $id]);
