<?php
declare(strict_types=1);

require_once __DIR__ . '/blog_markdown.php';

function schema_read_page_meta(string $html): array {
    $title = '';
    $desc = '';
    $img = '';
    if (preg_match('/<title[^>]*>(.*?)<\/title>/is', $html, $m)) {
        $title = html_entity_decode(trim($m[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }
    if (preg_match('/<meta[^>]*name=["\']description["\'][^>]*content=["\']([^"\']*)["\']/is', $html, $m)) {
        $desc = html_entity_decode(trim($m[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }
    if (preg_match('/<meta[^>]*property=["\']og:image["\'][^>]*content=["\']([^"\']*)["\']/is', $html, $m)) {
        $raw = trim($m[1]);
        if (str_starts_with($raw, '/product-photography-agency/')) {
            $img = SITE_CANONICAL_ORIGIN . substr($raw, strlen('/product-photography-agency'));
        } elseif (str_starts_with($raw, '/')) {
            $img = SITE_CANONICAL_ORIGIN . $raw;
        } else {
            $img = $raw;
        }
    }
    return ['title' => $title, 'desc' => $desc, 'img' => $img];
}

function schema_breadcrumb(string $pageUrl, array $items): array {
    $list = [];
    foreach ($items as $i => $it) {
        $list[] = [
            '@type' => 'ListItem',
            'position' => $i + 1,
            'name' => $it[0],
            'item' => $it[1],
        ];
    }
    return [
        '@type' => 'BreadcrumbList',
        '@id' => $pageUrl . '#breadcrumb',
        'itemListElement' => $list,
    ];
}

function schema_services_catalog(): array {
    return [
        'product-photography' => ['name' => 'Product Photography', 'img' => '/assets/images/srv-product.webp'],
        'ecommerce-photography' => ['name' => 'E-Commerce Photography', 'img' => '/assets/images/srv-ecommerce.webp'],
        'fashion-photography' => ['name' => 'Fashion Photography', 'img' => '/assets/images/srv-fashion.webp'],
        'jewellery-photography' => ['name' => 'Jewellery Photography', 'img' => '/assets/images/srv-jewellery.webp'],
        'food-photography' => ['name' => 'Food Photography', 'img' => '/assets/images/srv-food.webp'],
        'lifestyle-photography' => ['name' => 'Lifestyle Photography', 'img' => '/assets/images/srv-lifestyle.webp'],
        '360-degree-product-photography' => ['name' => '360-Degree Product Photography', 'img' => '/assets/images/srv-360.webp'],
        'photo-editing-retouching' => ['name' => 'Photo Editing & Retouching', 'img' => '/assets/images/srv-retouch.webp'],
        'white-background-photography' => ['name' => 'White Background Photography', 'img' => '/assets/images/srv-white.webp'],
    ];
}

function schema_local_business(): array {
    $origin = SITE_CANONICAL_ORIGIN;
    return [
        '@type' => 'LocalBusiness',
        '@id' => $origin . '/#localbusiness',
        'name' => 'Ecomshoot',
        'description' => 'Commercial product photography agency in New Delhi offering e-commerce catalog shoots, skincare, jewellery, fashion, food, lifestyle, white background, and 360-degree product photography.',
        'url' => $origin . '/',
        'image' => [
            $origin . '/assets/images/hero-studio.webp',
            $origin . '/assets/images/ecomshoot-logo.svg',
        ],
        'logo' => $origin . '/assets/images/ecomshoot-logo.svg',
        'telephone' => '+918767595464',
        'email' => 'lightyagami678@gmail.com',
        'address' => [
            '@type' => 'PostalAddress',
            'addressLocality' => 'New Delhi',
            'addressRegion' => 'Delhi',
            'addressCountry' => 'IN',
        ],
        'areaServed' => 'Delhi NCR, India',
        'openingHoursSpecification' => [
            [
                '@type' => 'OpeningHoursSpecification',
                'dayOfWeek' => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                'opens' => '10:00',
                'closes' => '19:00',
            ],
        ],
    ];
}

function schema_generate_for_page(string $routeKey, string $html, string $slug = ''): string {
    $origin = SITE_CANONICAL_ORIGIN;
    $orgId = $origin . '/#organization';
    $websiteId = $origin . '/#website';
    $org = site_organization_schema();
    $meta = schema_read_page_meta($html);
    $services = schema_services_catalog();

    // Individual blog post: always fetch live from MySQL by unique slug
    if ($routeKey === 'blog-detail' && $slug !== '') {
        try {
            $stmt = db()->prepare("SELECT * FROM blogs WHERE slug = ? LIMIT 1");
            $stmt->execute([$slug]);
            $row = $stmt->fetch();
            if ($row) {
                return build_blog_schema_json_ld($row);
            }
        } catch (Throwable $e) {
            error_log('Dynamic blog schema fetch error: ' . $e->getMessage());
        }
        $canon = $origin . '/blog/' . $slug;
        $graph = [
            $org,
            [
                '@type' => 'WebPage',
                '@id' => $canon . '#webpage',
                'url' => $canon,
                'name' => $meta['title'] ?: 'Blog Article | Ecomshoot',
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'inLanguage' => 'en-IN',
            ],
            schema_breadcrumb($canon, [['Home', $origin . '/'], ['Blog', $origin . '/blog'], [$meta['title'] ?: $slug, $canon]]),
        ];
        return json_encode(['@context' => 'https://schema.org', '@graph' => $graph], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) ?: '{}';
    }

    if ($routeKey === 'index') {
        $orgIndependent = array_merge(
            ['@context' => 'https://schema.org'],
            $org,
            [
                'description' => $meta['desc'] ?: 'Commercial product photography agency in New Delhi offering e-commerce catalog shoots, cosmetics, jewellery, fashion, food, lifestyle, white background, and 360-degree product photography.',
            ]
        );
        $siteGraph = [
            '@context' => 'https://schema.org',
            '@graph' => [
                schema_local_business(),
                [
                    '@type' => 'WebSite',
                    '@id' => $websiteId,
                    'url' => $origin . '/',
                    'name' => 'Ecomshoot',
                    'description' => $meta['desc'],
                    'publisher' => ['@id' => $orgId],
                    'inLanguage' => 'en-IN',
                ],
            ],
        ];
        return json_encode([
            '__multi__' => true,
            'blocks' => [$orgIndependent, $siteGraph],
        ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) ?: '{}';
    } elseif ($routeKey === 'about') {
        $url = $origin . '/about';
        $graph = [
            $org,
            [
                '@type' => 'AboutPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $meta['title'],
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'about' => ['@id' => $orgId],
                'inLanguage' => 'en-IN',
            ],
            schema_breadcrumb($url, [['Home', $origin . '/'], ['About', $url]]),
        ];
    } elseif ($routeKey === 'studio') {
        $url = $origin . '/studio';
        $graph = [
            $org,
            [
                '@type' => 'WebPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $meta['title'],
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'about' => ['@id' => $orgId],
                'inLanguage' => 'en-IN',
            ],
            schema_breadcrumb($url, [['Home', $origin . '/'], ['Our Studio', $url]]),
        ];
    } elseif ($routeKey === 'portfolio') {
        $url = $origin . '/portfolio';
        $graph = [
            $org,
            [
                '@type' => 'CollectionPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $meta['title'],
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'publisher' => ['@id' => $orgId],
                'inLanguage' => 'en-IN',
            ],
            schema_breadcrumb($url, [['Home', $origin . '/'], ['Portfolio', $url]]),
        ];
    } elseif ($routeKey === 'contact') {
        $url = $origin . '/contact';
        $graph = [
            $org,
            [
                '@type' => 'ContactPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $meta['title'],
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'mainEntity' => ['@id' => $orgId],
                'inLanguage' => 'en-IN',
            ],
            schema_breadcrumb($url, [['Home', $origin . '/'], ['Contact', $url]]),
        ];
    } elseif ($routeKey === 'services') {
        $url = $origin . '/services';
        $items = [];
        $pos = 1;
        foreach ($services as $sSlug => $sInfo) {
            $items[] = [
                '@type' => 'ListItem',
                'position' => $pos++,
                'name' => $sInfo['name'],
                'url' => $origin . '/services/' . $sSlug,
            ];
        }
        $graph = [
            $org,
            [
                '@type' => 'CollectionPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $meta['title'],
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'mainEntity' => ['@id' => $url . '#services-list'],
                'inLanguage' => 'en-IN',
            ],
            [
                '@type' => 'ItemList',
                '@id' => $url . '#services-list',
                'name' => 'Commercial Product Photography Services',
                'numberOfItems' => count($items),
                'itemListElement' => $items,
            ],
            schema_breadcrumb($url, [['Home', $origin . '/'], ['Services', $url]]),
        ];
    } elseif (isset($services[$routeKey])) {
        $sInfo = $services[$routeKey];
        $url = $origin . '/services/' . $routeKey;
        $svcImg = $meta['img'] !== '' ? $meta['img'] : ($origin . $sInfo['img']);
        $graph = [
            $org,
            [
                '@type' => 'WebPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $meta['title'],
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'mainEntity' => ['@id' => $url . '#service'],
                'inLanguage' => 'en-IN',
            ],
            [
                '@type' => 'Service',
                '@id' => $url . '#service',
                'name' => $sInfo['name'],
                'serviceType' => $sInfo['name'],
                'description' => $meta['desc'],
                'url' => $url,
                'image' => $svcImg,
                'provider' => ['@id' => $orgId],
                'areaServed' => 'Delhi NCR, India',
            ],
            schema_breadcrumb($url, [
                ['Home', $origin . '/'],
                ['Services', $origin . '/services'],
                [$sInfo['name'], $url],
            ]),
        ];
    } elseif ($routeKey === 'blog') {
        $url = $origin . '/blog';
        $blogList = [];
        try {
            $rows = db()->query("SELECT title, slug FROM blogs WHERE status='published' ORDER BY is_featured DESC, COALESCE(published_at, created_at) DESC, id DESC")->fetchAll();
            $pos = 1;
            foreach ($rows as $r) {
                $blogList[] = [
                    '@type' => 'ListItem',
                    'position' => $pos++,
                    'name' => trim((string) $r['title']),
                    'url' => $origin . '/blog/' . $r['slug'],
                ];
            }
        } catch (Throwable $e) {
            error_log('Dynamic blog list schema error: ' . $e->getMessage());
        }
        $graph = [
            $org,
            [
                '@type' => 'Blog',
                '@id' => $url . '#blog',
                'url' => $url,
                'name' => 'Ecomshoot Blog',
                'description' => $meta['desc'],
                'publisher' => ['@id' => $orgId],
                'inLanguage' => 'en-IN',
            ],
            [
                '@type' => 'CollectionPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $meta['title'],
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'mainEntity' => ['@id' => $url . '#blog-list'],
                'inLanguage' => 'en-IN',
            ],
            [
                '@type' => 'ItemList',
                '@id' => $url . '#blog-list',
                'name' => 'Published Blog Articles',
                'numberOfItems' => count($blogList),
                'itemListElement' => $blogList,
            ],
            schema_breadcrumb($url, [['Home', $origin . '/'], ['Blog', $url]]),
        ];
    } else {
        $url = $origin . '/';
        $graph = [
            $org,
            [
                '@type' => 'WebPage',
                '@id' => $url . '#webpage',
                'url' => $url,
                'name' => $meta['title'],
                'description' => $meta['desc'],
                'isPartOf' => ['@id' => $websiteId],
                'inLanguage' => 'en-IN',
            ],
        ];
    }

    return json_encode(
        ['@context' => 'https://schema.org', '@graph' => $graph],
        JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT
    ) ?: '{}';
}

function schema_inject_into_html(string $html, string $jsonLd): string {
    // Strip any existing static JSON-LD script blocks so there is NEVER duplicate output
    $clean = preg_replace('/\s*<script[^>]*type=["\']application\/ld\+json["\'][^>]*>.*?<\/script>\s*/is', "\n", $html);
    if (!is_string($clean)) {
        $clean = $html;
    }
    $decoded = json_decode($jsonLd, true);
    if (is_array($decoded) && !empty($decoded['__multi__']) && is_array($decoded['blocks'] ?? null)) {
        $script = '';
        foreach ($decoded['blocks'] as $block) {
            $blockJson = json_encode($block, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
            if (!is_string($blockJson)) continue;
            $indented = '  ' . str_replace("\n", "\n  ", trim($blockJson));
            $script .= "  <script type=\"application/ld+json\" data-schema-source=\"php-dynamic\">\n{$indented}\n  </script>\n";
        }
    } else {
        $indented = '  ' . str_replace("\n", "\n  ", trim($jsonLd));
        $script = "  <script type=\"application/ld+json\" data-schema-source=\"php-dynamic\">\n{$indented}\n  </script>\n";
    }
    $out = preg_replace('/(<\/head>)/i', $script . '$1', $clean, 1);
    return is_string($out) ? $out : $clean;
}
