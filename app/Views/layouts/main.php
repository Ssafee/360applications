<?php
$name        = '360 applications';
$title       = $name . ' — Web & Mobile Application Development';
$description = $name . ' is a software company that designs, builds and supports web applications and mobile apps for businesses.';
$home        = 'https://360applications.com/';
$shareImage  = $home . 'og-image.jpg?v=3';
$schema      = [
    '@context' => 'https://schema.org',
    '@graph'   => [
        ['@type' => 'Organization', '@id' => $home . '#organization', 'name' => $name, 'url' => $home, 'email' => 'hello@360applications.com', 'logo' => $home . 'logo.webp', 'description' => $description],
        ['@type' => 'WebSite', '@id' => $home . '#website', 'url' => $home, 'name' => $name, 'publisher' => ['@id' => $home . '#organization'], 'inLanguage' => 'en'],
        ['@type' => 'Service', 'name' => 'Web application development', 'provider' => ['@id' => $home . '#organization']],
        ['@type' => 'Service', 'name' => 'Mobile application development', 'provider' => ['@id' => $home . '#organization']],
    ],
];
?>
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title><?= esc($title) ?></title>
    <meta name="description" content="<?= esc($description) ?>">
    <meta name="author" content="<?= esc($name) ?>">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <meta name="theme-color" content="#eef3ff">
    <meta name="color-scheme" content="light">
    <meta name="application-name" content="<?= esc($name) ?>">
    <link rel="canonical" href="<?= $home ?>">
    <meta property="og:locale" content="en_US">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="<?= esc($name) ?>">
    <meta property="og:title" content="<?= esc($title) ?>">
    <meta property="og:description" content="<?= esc($description) ?>">
    <meta property="og:url" content="<?= $home ?>">
    <meta property="og:image" content="<?= $shareImage ?>">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="<?= esc($name) ?> — web and mobile applications">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?= esc($title) ?>">
    <meta name="twitter:description" content="<?= esc($description) ?>">
    <meta name="twitter:image" content="<?= $shareImage ?>">
    <link rel="icon" href="<?= base_url('favicon.ico') ?>" sizes="any">
    <link rel="icon" type="image/png" href="<?= base_url('icon-32.png') ?>" sizes="32x32">
    <link rel="apple-touch-icon" href="<?= base_url('apple-touch-icon.png') ?>">
    <link rel="manifest" href="<?= base_url('site.webmanifest') ?>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=DM+Sans:wght@400;500;700&display=swap">
    <link rel="stylesheet" href="<?= base_url('style.css') ?>?v=9">
    <script type="application/ld+json"><?= json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?></script>
  </head>
  <body id="top">
    <a class="skip" href="#main">Skip to content</a>
<?= $this->include('partials/header') ?>
    <main id="main">
<?= $this->renderSection('content') ?>
    </main>
<?= $this->include('partials/footer') ?>
    <script src="<?= base_url('main.js') ?>?v=5" defer></script>
  </body>
</html>
