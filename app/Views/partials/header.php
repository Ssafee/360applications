<?php
$links = array_filter([
    'services' => 'Services',
    'about'    => 'Our 360°',
    'products' => empty($products) ? null : 'Products',
    'projects' => empty($projects) ? null : 'Projects',
    'apps'     => empty($apps) ? null : 'Apps',
]);
?>
    <header class="site-header">
      <div class="dock">
        <a class="brand" href="#top" aria-label="360 applications, back to top"><img src="<?= base_url('logo.webp') ?>" alt="360 applications" width="2048" height="736"></a>
        <nav id="site-nav" aria-label="Primary">
<?php foreach ($links as $id => $label): ?>
          <a href="#<?= $id ?>"><?= $label ?></a>
<?php endforeach ?>
          <a class="btn btn-solid" href="#contact">Contact us</a>
        </nav>
        <button id="menu" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      </div>
    </header>
