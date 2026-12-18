<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit;
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = parse_url($origin, PHP_URL_HOST);
    $host = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
    if (!is_string($originHost) || strcasecmp($originHost, $host) !== 0) {
        respond(false, 'Could not send your message. Try again.', 403);
    }
}

if (trim((string) ($_POST['company_url'] ?? '')) !== '') {
    respond(true, "Thanks. We'll be in touch.");
}

$name = clean_text((string) ($_POST['name'] ?? ''), 80);
$email = strtolower(trim((string) ($_POST['email'] ?? '')));
$message = clean_text((string) ($_POST['message'] ?? ''), 1000);
$allowed = ['Automation', 'Web applications', 'Mobile applications', 'Game development', 'Not sure yet'];
$picked = $_POST['interest'] ?? [];
if (!is_array($picked)) {
    $picked = [$picked];
}
$interest = [];
foreach ($picked as $item) {
    $item = trim((string) $item);
    if (in_array($item, $allowed, true) && !in_array($item, $interest, true)) {
        $interest[] = $item;
    }
}

if ($name === '') {
    respond(false, 'Enter your name.', 422);
}
if (strlen($email) > 254 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(false, 'Enter a valid email address.', 422);
}
if ($interest === []) {
    respond(false, 'Choose what you are interested in.', 422);
}

$dir = __DIR__ . DIRECTORY_SEPARATOR . 'data';
$file = $dir . DIRECTORY_SEPARATOR . 'inquiries.json';
if (!is_dir($dir) && !mkdir($dir, 0755, true) && !is_dir($dir)) {
    respond(false, 'Could not send your message. Try again.', 500);
}

$handle = fopen($file, 'c+');
if ($handle === false) {
    respond(false, 'Could not send your message. Try again.', 500);
}

try {
    if (!flock($handle, LOCK_EX)) {
        respond(false, 'Could not send your message. Try again.', 500);
    }

    $raw = stream_get_contents($handle);
    $list = json_decode($raw === false || $raw === '' ? '[]' : $raw, true);
    if (!is_array($list)) {
        $list = [];
    }
    if (count($list) >= 5000) {
        respond(false, 'Could not send your message. Try again.', 503);
    }

    $list[] = [
        'name' => $name,
        'email' => $email,
        'interest' => $interest,
        'message' => $message,
        'submitted_at' => gmdate('c'),
    ];

    $json = json_encode($list, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false) {
        respond(false, 'Could not send your message. Try again.', 500);
    }

    rewind($handle);
    ftruncate($handle, 0);
    fwrite($handle, $json . "\n");
    fflush($handle);
} finally {
    flock($handle, LOCK_UN);
    fclose($handle);
}

respond(true, "Thanks. We'll be in touch.");

function clean_text(string $value, int $max): string
{
    $value = trim(strip_tags($value));
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $value) ?? '';
    if (strlen($value) > $max) {
        $value = substr($value, 0, $max);
    }
    return $value;
}

function respond(bool $ok, string $message, int $status = 200): void
{
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    $requestedWith = $_SERVER['HTTP_X_REQUESTED_WITH'] ?? '';
    $wantsJson = strpos($accept, 'application/json') !== false || $requestedWith === 'fetch';

    if ($wantsJson) {
        http_response_code($ok ? 200 : $status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $message]);
        exit;
    }

    header('Location: ./?saved=' . ($ok ? '1' : '0') . '#footer', true, 303);
    exit;
}
