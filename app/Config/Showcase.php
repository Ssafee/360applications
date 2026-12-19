<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

/**
 * Content of the Products, Projects and Apps sections of the home page.
 *
 * These are PLACEHOLDERS. Replace them with real entries before publishing.
 * Products also take 'features' (short list) and 'image' (a screenshot in public/,
 * e.g. 'screens/one.png'; leave empty to show a drawn placeholder).
 * Set 'url' to a link to show "Learn more" on a card; leave it empty to hide it.
 * An empty list hides the whole section and its menu link.
 */
class Showcase extends BaseConfig
{
    public array $products = [
        ['name' => 'Product name one', 'type' => 'Web platform', 'text' => 'One or two sentences: who this product is for and the problem it solves.', 'url' => '', 'image' => '', 'features' => ['Key capability one', 'Key capability two', 'Key capability three', 'Key capability four']],
        ['name' => 'Product name two', 'type' => 'Web and mobile', 'text' => 'One or two sentences: who this product is for and the problem it solves.', 'url' => '', 'image' => '', 'features' => ['Key capability one', 'Key capability two', 'Key capability three', 'Key capability four']],
        ['name' => 'Product name three', 'type' => 'Business software', 'text' => 'One or two sentences: who this product is for and the problem it solves.', 'url' => '', 'image' => '', 'features' => ['Key capability one', 'Key capability two', 'Key capability three', 'Key capability four']],
    ];

    public array $projects = [
        ['name' => 'Project name one', 'type' => 'Web application', 'text' => 'What the client needed, what was built and what changed for them.', 'url' => ''],
        ['name' => 'Project name two', 'type' => 'Mobile application', 'text' => 'What the client needed, what was built and what changed for them.', 'url' => ''],
    ];

    public array $apps = [
        ['name' => 'App name one', 'type' => 'iOS and Android', 'text' => 'A short line about what people do with this app.', 'url' => ''],
        ['name' => 'App name two', 'type' => 'Android', 'text' => 'A short line about what people do with this app.', 'url' => ''],
        ['name' => 'App name three', 'type' => 'iOS', 'text' => 'A short line about what people do with this app.', 'url' => ''],
        ['name' => 'App name four', 'type' => 'iOS and Android', 'text' => 'A short line about what people do with this app.', 'url' => ''],
    ];
}
