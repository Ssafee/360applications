<?= $this->extend('layouts/main') ?>

<?= $this->section('content') ?>
      <section class="hero">
        <div class="wrap center">
          <p class="chip">360 applications · web and mobile software company</p>
          <h1>One idea.<br><span>Every screen.</span></h1>
          <p class="lead">We design and build web applications and mobile apps that share one design, one set of data and one team behind them.</p>
          <div class="actions"><a class="btn btn-solid" href="#contact">Start your project</a><a class="btn btn-soft" href="#services">See what we build</a></div>

          <div class="switch" role="group" aria-label="Preview the same product on">
            <button type="button" data-view="web" aria-pressed="true">Web</button>
            <button type="button" data-view="mobile" aria-pressed="false">Mobile</button>
          </div>
          <div class="stage" id="stage" data-view="web" aria-hidden="true">
            <div class="device">
              <div class="chrome"><i></i><i></i><i></i><span></span></div>
              <div class="ui">
                <div class="u-menu"><i></i><i></i><i></i><i></i></div>
                <div class="u-hello"><i></i><i></i></div>
                <div class="u-a"></div><div class="u-b"></div><div class="u-c"></div>
                <div class="u-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                <div class="u-list"><i></i><i></i><i></i></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section wrap" id="services">
        <p class="kicker">Services</p>
        <h2>Two platforms, one partner</h2>
        <div class="bento">
          <article class="tile web">
            <h3>Web applications</h3>
            <p>Customer portals, SaaS platforms, internal systems and e-commerce that run in any modern browser.</p>
            <ul><li>Portals</li><li>Dashboards</li><li>SaaS</li><li>E-commerce</li></ul>
          </article>
          <article class="tile mobile">
            <h3>Mobile applications</h3>
            <p>iOS and Android apps for customers and staff, native or cross-platform.</p>
            <ul><li>iOS</li><li>Android</li><li>Offline</li><li>Payments</li></ul>
          </article>
          <article class="tile small"><h3>UI and UX design</h3><p>Prototypes you can try before we build.</p></article>
          <article class="tile small"><h3>APIs and integrations</h3><p>Payment, CRM and business systems, connected.</p></article>
          <article class="tile small"><h3>Workflow automation</h3><p>Fewer repetitive manual steps.</p></article>
          <article class="tile small"><h3>Support</h3><p>Updates, monitoring and improvements.</p></article>
        </div>
      </section>

      <section class="section circle" id="about">
        <div class="wrap">
          <p class="kicker">About us</p>
          <h2>The 360° way of working</h2>
          <p class="intro">360 applications is a software company. We stay with your product all the way round: from the first conversation, through launch, and back into the next improvement.</p>
<?php $stages = [
    'Discover' => 'We map your goals, users and requirements, and agree what the first release must do.',
    'Design'   => 'You review wireframes and a clickable prototype before development starts.',
    'Build'    => 'We develop in stages and share working software as features are ready.',
    'Test'     => 'We check key journeys across browsers and phones, with security in mind.',
    'Launch'   => 'We plan the rollout, release to the web and the app stores, and watch how it goes.',
    'Support'  => 'We maintain and extend the product, using real feedback to plan what comes next.',
]; ?>
          <div class="orbit" id="orbit">
            <div class="ring">
              <img src="<?= base_url('icon-192.png') ?>" alt="" width="192" height="192" loading="lazy">
<?php $i = 0; foreach ($stages as $stage => $text): ?>
              <button type="button" style="--i:<?= $i ?>" aria-controls="stage-<?= $i ?>" aria-pressed="<?= $i === 0 ? 'true' : 'false' ?>"><?= $stage ?></button>
<?php $i++; endforeach ?>
            </div>
            <div class="notes" aria-live="polite">
<?php $i = 0; foreach ($stages as $stage => $text): ?>
              <article id="stage-<?= $i ?>">
                <b><?= $i + 1 ?> of <?= count($stages) ?></b>
                <h3><?= $stage ?></h3>
                <p><?= $text ?></p>
              </article>
<?php $i++; endforeach ?>
            </div>
          </div>
        </div>
      </section>

<?php if ($products !== []): ?>
      <section class="section wrap" id="products">
        <p class="kicker">Our products</p>
        <h2>Made and run by us</h2>
        <div class="stack">
<?php foreach ($products as $i => $product): ?>
          <article class="slab" style="--n:<?= $i ?>">
            <div>
              <span class="pill"><?= esc($product['type']) ?></span>
              <h3><?= esc($product['name']) ?></h3>
              <p><?= esc($product['text']) ?></p>
              <ul>
<?php foreach ($product['features'] as $feature): ?>
                <li><?= esc($feature) ?></li>
<?php endforeach ?>
              </ul>
<?php if ($product['url'] !== ''): ?>
              <a class="btn btn-solid" href="<?= esc($product['url'], 'attr') ?>">Visit <?= esc($product['name']) ?></a>
<?php endif ?>
            </div>
            <div class="shot">
<?php if ($product['image'] !== ''): ?>
              <img src="<?= base_url($product['image']) ?>" alt="<?= esc($product['name'], 'attr') ?> screen" loading="lazy">
<?php else: ?>
              <span aria-hidden="true">Screenshot</span>
<?php endif ?>
            </div>
          </article>
<?php endforeach ?>
        </div>
      </section>
<?php endif ?>

<?php if ($projects !== []): ?>
      <section class="section wrap" id="projects">
        <p class="kicker">Our projects</p>
        <h2>Work we have delivered</h2>
        <div class="cases">
<?php foreach ($projects as $project): ?>
          <article>
            <div class="cover" aria-hidden="true"><?= esc(mb_substr($project['type'], 0, 3)) ?></div>
            <span class="pill"><?= esc($project['type']) ?></span>
            <h3><?= esc($project['name']) ?></h3>
            <p><?= esc($project['text']) ?></p>
<?php if ($project['url'] !== ''): ?>
            <a href="<?= esc($project['url'], 'attr') ?>">Read about <?= esc($project['name']) ?> →</a>
<?php endif ?>
          </article>
<?php endforeach ?>
        </div>
      </section>
<?php endif ?>

<?php if ($apps !== []): ?>
      <section class="section shelf" id="apps">
        <div class="wrap">
          <p class="kicker">Our apps</p>
          <h2>On your home screen</h2>
          <div class="apps">
<?php foreach ($apps as $app): ?>
            <article>
              <span class="icon" aria-hidden="true"><?= esc(mb_substr($app['name'], 0, 1)) ?></span>
              <div>
                <h3><?= esc($app['name']) ?></h3>
                <small><?= esc($app['type']) ?></small>
                <p><?= esc($app['text']) ?></p>
              </div>
<?php if ($app['url'] !== ''): ?>
              <a class="get" href="<?= esc($app['url'], 'attr') ?>" aria-label="Get <?= esc($app['name'], 'attr') ?>">Get</a>
<?php endif ?>
            </article>
<?php endforeach ?>
          </div>
        </div>
      </section>
<?php endif ?>

<?= $this->include('partials/contact') ?>
<?= $this->endSection() ?>
