# 360 applications

Company website built with CodeIgniter 4. Needs PHP 8.2+ with intl and mbstring, and Composer.

## Run locally

    composer install
    copy env .env        (then set CI_ENVIRONMENT = development and app.baseURL = 'http://localhost:8080/')
    php spark serve

## Where things are

    app/Config/Showcase.php         products, projects and apps (placeholders: fill in)
    app/Views/home.php              page sections
    app/Views/layouts/main.php      head, search metadata, scripts
    app/Views/partials/             header, footer, cards, contact form
    app/Controllers/Contact.php     contact form handling
    app/Libraries/InquiryStore.php  saves messages
    public/                         CSS, JavaScript, images, robots.txt, sitemap.xml
    writable/data/inquiries.json    contact messages (outside the web root)

## Deploy

1. Run `composer install --no-dev --optimize-autoloader` and upload the project, including `vendor/`.
2. Point the document root at `public/`. If the host does not allow that, upload everything to
   `public_html`; the root `.htaccess` serves from `public/`.
3. Make `writable/` writable by the web server.
4. Do not upload your local `.env`. Without one the site runs in production mode.

When replacing the old static site, move `data/inquiries.json` to `writable/data/inquiries.json`
so earlier messages are kept, then delete the old files from the server.

## Test

    composer test
