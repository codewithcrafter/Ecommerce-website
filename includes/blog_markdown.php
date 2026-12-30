<?php
declare(strict_types=1);
require_once __DIR__ . '/db.php';

const SITE_CANONICAL_ORIGIN = 'https://demo.ecomshoots.in';
const BLOG_MD_DIR = __DIR__ . '/../markdown/blog';
const LLMS_TXT_PATH = __DIR__ . '/../llms.txt';
const SITEMAP_XML_PATH = __DIR__ . '/../sitemap.xml';

function blog_clean_text(string $s): string {
    return trim(html_entity_decode(strip_tags($s), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
}

function blog_html_to_markdown(string $html): string {
    if (trim($html) === '') return '';
    // Normalize inline formatting before block extraction
    $md = $html;
    $md = preg_replace('/<br\s*\/?>/i', "\n", $md);
    $md = preg_replace_callback('/<a\s+[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)<\/a>/is', function ($m) {
        $label = blog_clean_text($m[2]);
        $href = trim($m[1]);
        if (str_starts_with($href, '/product-photography-agency/')) {
            $href = SITE_CANONICAL_ORIGIN . substr($href, strlen('/product-photography-agency'));
        } elseif (str_starts_with($href, '/')) {
            $href = SITE_CANONICAL_ORIGIN . $href;
        }
        return "[{$label}]({$href})";
    }, $md);
    $md = preg_replace_callback('/<(?:strong|b)[^>]*>(.*?)<\/(?:strong|b)>/is', fn($m) => '**' . trim($m[1]) . '**', $md);
    $md = preg_replace_callback('/<(?:em|i)[^>]*>(.*?)<\/(?:em|i)>/is', fn($m) => '*' . trim($m[1]) . '*', $md);

    // Figures & images
    $md = preg_replace_callback('/<img\s+[^>]*>/is', function ($m) {
        $tag = $m[0];
        $src = preg_match('/src=["\']([^"\']+)["\']/i', $tag, $sm) ? $sm[1] : '';
        $alt = preg_match('/alt=["\']([^"\']*)["\']/i', $tag, $am) ? $am[1] : '';
        if (str_starts_with($src, '/product-photography-agency/')) {
            $src = SITE_CANONICAL_ORIGIN . substr($src, strlen('/product-photography-agency'));
        } elseif ($src !== '' && !preg_match('/^https?:/i', $src)) {
            $src = SITE_CANONICAL_ORIGIN . '/' . ltrim($src, '/');
        }
        return $src !== '' ? "\n\n![{$alt}]({$src})\n\n" : '';
    }, $md);

    // Block elements
    $md = preg_replace_callback('/<h2[^>]*>(.*?)<\/h2>/is', fn($m) => "\n\n## " . blog_clean_text($m[1]) . "\n\n", $md);
    $md = preg_replace_callback('/<h3[^>]*>(.*?)<\/h3>/is', fn($m) => "\n\n### " . blog_clean_text($m[1]) . "\n\n", $md);
    $md = preg_replace_callback('/<blockquote[^>]*>(.*?)<\/blockquote>/is', function ($m) {
        $lines = preg_split('/\r?\n/', trim(blog_clean_text($m[1])));
        return "\n\n" . implode("\n", array_map(fn($l) => '> ' . trim($l), $lines)) . "\n\n";
    }, $md);
    $md = preg_replace_callback('/<ol[^>]*>(.*?)<\/ol>/is', function ($m) {
        $i = 0;
        preg_match_all('/<li[^>]*>(.*?)<\/li>/is', $m[1], $items);
        $out = [];
        foreach ($items[1] as $it) {
            $i++;
            $out[] = $i . '. ' . trim(strip_tags($it));
        }
        return "\n\n" . implode("\n", $out) . "\n\n";
    }, $md);
    $md = preg_replace_callback('/<ul[^>]*>(.*?)<\/ul>/is', function ($m) {
        preg_match_all('/<li[^>]*>(.*?)<\/li>/is', $m[1], $items);
        $out = array_map(fn($it) => '- ' . trim(strip_tags($it)), $items[1]);
        return "\n\n" . implode("\n", $out) . "\n\n";
    }, $md);
    $md = preg_replace_callback('/<p[^>]*>(.*?)<\/p>/is', fn($m) => "\n\n" . trim(strip_tags($m[1])) . "\n\n", $md);

    $md = strip_tags($md);
    $md = html_entity_decode($md, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $md = str_replace(["\r\n", "\r"], "\n", $md);
    $md = preg_replace("/[ \t]+\n/", "\n", $md);
    $md = preg_replace("/\n{3,}/", "\n\n", $md);
    return trim($md);
}

function build_blog_markdown(array $blog): string {
    $title = trim((string) ($blog['title'] ?? 'Untitled Article'));
    $slug = trim((string) ($blog['slug'] ?? ''));
    $pageUrl = SITE_CANONICAL_ORIGIN . '/blog/' . $slug;
    $canonical = trim((string) ($blog['canonical_url'] ?? ''));
    if ($canonical === '' || str_starts_with($canonical, '/product-photography-agency/')) {
        $canonical = $pageUrl;
    } elseif (str_starts_with($canonical, '/')) {
        $canonical = SITE_CANONICAL_ORIGIN . $canonical;
    }
    $pubDate = !empty($blog['published_at']) ? date('Y-m-d', strtotime((string) $blog['published_at'])) : date('Y-m-d');
    $author = trim((string) ($blog['author_name'] ?? 'VisualNest Editorial Desk'));
    $imgPath = trim((string) ($blog['image_path'] ?? ''));
    if ($imgPath !== '' && !preg_match('/^https?:/i', $imgPath)) {
        $imgUrl = SITE_CANONICAL_ORIGIN . '/' . ltrim($imgPath, '/');
    } else {
        $imgUrl = $imgPath;
    }
    $imgAlt = trim((string) ($blog['image_alt'] ?? $title));
    $excerpt = trim((string) ($blog['excerpt'] ?? ''));
    $bodyMd = blog_html_to_markdown((string) ($blog['content'] ?? ''));

    $lines = [
        "# {$title}",
        "",
        "* Original page: {$pageUrl}",
        "* Page type: Blog article",
        "* Canonical URL: {$canonical}",
        "* Published date: {$pubDate}",
        "* Author: {$author}",
    ];
    if ($imgUrl !== '') {
        $lines[] = "* Featured image: {$imgUrl} ({$imgAlt})";
    }
    $lines[] = "";
    $lines[] = "## Summary";
    $lines[] = "";
    $lines[] = $excerpt !== '' ? $excerpt : $title;
    $lines[] = "";
    $lines[] = "## Content";
    $lines[] = "";
    $lines[] = $bodyMd;

    $faqs = json_decode((string) ($blog['faqs_json'] ?? '[]'), true);
    if (is_array($faqs) && count($faqs) > 0) {
        $faqLines = [];
        foreach ($faqs as $f) {
            $q = trim((string) ($f['question'] ?? ''));
            $a = trim((string) ($f['answer'] ?? ''));
            if ($q !== '' && $a !== '') {
                $faqLines[] = "### {$q}\n\n{$a}";
            }
        }
        if ($faqLines) {
            $lines[] = "";
            $lines[] = "## Frequently Asked Questions";
            $lines[] = "";
            $lines[] = implode("\n\n", $faqLines);
        }
    }

    return implode("\n", $lines) . "\n";
}

function delete_blog_markdown_file(string $slug): void {
    $safe = basename(trim($slug));
    if ($safe === '') return;
    $path = BLOG_MD_DIR . '/' . $safe . '.md';
    if (is_file($path)) {
        @unlink($path);
    }
}

function sync_blog_markdown_file(array $blog): void {
    $slug = basename(trim((string) ($blog['slug'] ?? '')));
    if ($slug === '') return;
    if (($blog['status'] ?? 'draft') !== 'published') {
        delete_blog_markdown_file($slug);
        return;
    }
    if (!is_dir(BLOG_MD_DIR)) {
        @mkdir(BLOG_MD_DIR, 0755, true);
    }
    file_put_contents(BLOG_MD_DIR . '/' . $slug . '.md', build_blog_markdown($blog));
}

function sync_seo_files(): void {
    $rows = db()->query("SELECT title, slug, excerpt, published_at, updated_at, created_at FROM blogs WHERE status='published' ORDER BY is_featured DESC, COALESCE(published_at, created_at) DESC, id DESC")->fetchAll();

    // 1. Update llms.txt Blog section
    if (is_file(LLMS_TXT_PATH)) {
        $llms = (string) file_get_contents(LLMS_TXT_PATH);
        $blogSection = "## Blog\n- [Blog & Photography Guides](" . SITE_CANONICAL_ORIGIN . "/blog): Practical guides on marketplace image planning, studio lighting for reflective products, and e-commerce visual standards.\n";
        foreach ($rows as $r) {
            $t = trim((string) $r['title']);
            $s = trim((string) $r['slug']);
            $ex = preg_replace('/\s+/', ' ', trim((string) ($r['excerpt'] ?? $t)));
            $blogSection .= "- [{$t}](" . SITE_CANONICAL_ORIGIN . "/blog/{$s}) ([Markdown](" . SITE_CANONICAL_ORIGIN . "/blog/{$s}.md)): {$ex}\n";
        }
        $updated = preg_replace('/## Blog\b.*?(?=\n## |\z)/s', rtrim($blogSection) . "\n", $llms, 1);
        if (is_string($updated) && $updated !== '') {
            file_put_contents(LLMS_TXT_PATH, $updated);
        }
    }

    // 2. Update sitemap.xml (canonical HTML URLs only, no .md URLs)
    $staticUrls = [
        ['loc' => SITE_CANONICAL_ORIGIN . '/', 'changefreq' => 'weekly', 'priority' => '1.0'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/about', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/studio', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/portfolio', 'changefreq' => 'weekly', 'priority' => '0.9'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services', 'changefreq' => 'weekly', 'priority' => '0.9'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/product-photography', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/ecommerce-photography', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/fashion-photography', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/jewellery-photography', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/food-photography', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/lifestyle-photography', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/360-degree-product-photography', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/photo-editing-retouching', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/services/white-background-photography', 'changefreq' => 'monthly', 'priority' => '0.8'],
        ['loc' => SITE_CANONICAL_ORIGIN . '/blog', 'changefreq' => 'weekly', 'priority' => '0.8'],
    ];

    $today = date('Y-m-d');
    $xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
    $seen = [];
    foreach ($staticUrls as $u) {
        $seen[$u['loc']] = true;
        $xml[] = "  <url>\n    <loc>{$u['loc']}</loc>\n    <lastmod>{$today}</lastmod>\n    <changefreq>{$u['changefreq']}</changefreq>\n    <priority>{$u['priority']}</priority>\n  </url>";
    }
    foreach ($rows as $r) {
        $loc = SITE_CANONICAL_ORIGIN . '/blog/' . rawurlencode(trim((string) $r['slug']));
        if (isset($seen[$loc])) continue;
        $seen[$loc] = true;
        $lmSrc = $r['updated_at'] ?: ($r['published_at'] ?: $r['created_at']);
        $lm = $lmSrc ? date('Y-m-d', strtotime((string) $lmSrc)) : $today;
        $xml[] = "  <url>\n    <loc>{$loc}</loc>\n    <lastmod>{$lm}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>";
    }
    $xml[] = "  <url>\n    <loc>" . SITE_CANONICAL_ORIGIN . "/contact</loc>\n    <lastmod>{$today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>";
    $xml[] = '</urlset>';
    file_put_contents(SITEMAP_XML_PATH, implode("\n", $xml) . "\n");
}

function site_organization_schema(): array {
    return [
        '@type' => 'Organization',
        '@id' => SITE_CANONICAL_ORIGIN . '/#organization',
        'name' => 'Ecomshoot',
        'url' => SITE_CANONICAL_ORIGIN . '/',
        'logo' => [
            '@type' => 'ImageObject',
            'url' => SITE_CANONICAL_ORIGIN . '/assets/images/ecomshoot-logo.svg',
        ],
        'image' => SITE_CANONICAL_ORIGIN . '/assets/images/ecomshoot-logo.svg',
        'email' => 'lightyagami678@gmail.com',
        'telephone' => '+918767595464',
        'address' => [
            '@type' => 'PostalAddress',
            'addressLocality' => 'New Delhi',
            'addressRegion' => 'Delhi',
            'addressCountry' => 'IN',
        ],
        'areaServed' => 'Delhi NCR, India',
    ];
}

function normalize_canonical_blog_url(array $blog): string {
    $slug = trim((string) ($blog['slug'] ?? ''));
    $defaultUrl = SITE_CANONICAL_ORIGIN . '/blog/' . $slug;
    $canon = trim((string) ($blog['canonical_url'] ?? ''));
    if (
        $canon === '' ||
        str_starts_with($canon, '/product-photography-agency/') ||
        str_starts_with($canon, '/blog/') ||
        str_contains($canon, 'localhost') ||
        str_ends_with(strtolower($canon), '.html') ||
        str_ends_with(strtolower($canon), '.php') ||
        str_ends_with(strtolower($canon), '.md')
    ) {
        return $defaultUrl;
    }
    if (str_starts_with($canon, '/')) {
        return SITE_CANONICAL_ORIGIN . $canon;
    }
    return $canon;
}

function build_blog_schema_json_ld(array $blog): string {
    $title = trim((string) ($blog['title'] ?? 'Blog Article'));
    $slug = trim((string) ($blog['slug'] ?? ''));
    $pageUrl = normalize_canonical_blog_url($blog);
    $desc = trim((string) ($blog['meta_description'] ?? '')) ?: trim((string) ($blog['excerpt'] ?? '')) ?: $title;
    $authorName = trim((string) ($blog['author_name'] ?? '')) ?: 'VisualNest Editorial Desk';
    $authorRole = trim((string) ($blog['author_role'] ?? ''));
    $pubRaw = (string) ($blog['published_at'] ?? ($blog['created_at'] ?? ''));
    $modRaw = (string) ($blog['updated_at'] ?? $pubRaw);
    $datePublished = $pubRaw !== '' ? date('c', strtotime($pubRaw)) : date('c');
    $dateModified = $modRaw !== '' ? date('c', strtotime($modRaw)) : $datePublished;

    $imgPath = trim((string) ($blog['image_path'] ?? ''));
    if ($imgPath === '') {
        $imgUrl = SITE_CANONICAL_ORIGIN . '/assets/images/hero-studio.webp';
    } elseif (preg_match('/^https?:/i', $imgPath)) {
        $imgUrl = $imgPath;
    } elseif (str_starts_with($imgPath, '/product-photography-agency/')) {
        $imgUrl = SITE_CANONICAL_ORIGIN . substr($imgPath, strlen('/product-photography-agency'));
    } else {
        $imgUrl = SITE_CANONICAL_ORIGIN . '/' . ltrim($imgPath, '/');
    }

    $orgId = SITE_CANONICAL_ORIGIN . '/#organization';
    $org = site_organization_schema();
    $breadcrumb = [
        '@type' => 'BreadcrumbList',
        '@id' => $pageUrl . '#breadcrumb',
        'itemListElement' => [
            ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => SITE_CANONICAL_ORIGIN . '/'],
            ['@type' => 'ListItem', 'position' => 2, 'name' => 'Blog', 'item' => SITE_CANONICAL_ORIGIN . '/blog'],
            ['@type' => 'ListItem', 'position' => 3, 'name' => $title, 'item' => $pageUrl],
        ],
    ];
    $author = ['@type' => 'Person', 'name' => $authorName];
    if ($authorRole !== '') {
        $author['jobTitle'] = $authorRole;
    }
    $blogPosting = [
        '@type' => 'BlogPosting',
        '@id' => $pageUrl . '#article',
        'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $pageUrl],
        'headline' => $title,
        'description' => $desc,
        'url' => $pageUrl,
        'image' => [$imgUrl],
        'datePublished' => $datePublished,
        'dateModified' => $dateModified,
        'author' => $author,
        'publisher' => ['@id' => $orgId],
    ];
    $wordCount = str_word_count(strip_tags((string) ($blog['content'] ?? '')));
    if ($wordCount > 0) {
        $blogPosting['wordCount'] = $wordCount;
    }
    if (!empty($blog['category_name'])) {
        $blogPosting['articleSection'] = trim((string) $blog['category_name']);
    }

    $graph = [$org, $breadcrumb, $blogPosting];

    // Add FAQPage when valid FAQs exist
    $faqs = json_decode((string) ($blog['faqs_json'] ?? '[]'), true);
    if (is_array($faqs) && $faqs) {
        $entities = [];
        foreach ($faqs as $f) {
            $q = trim((string) ($f['question'] ?? ''));
            $a = trim((string) ($f['answer'] ?? ''));
            if ($q !== '' && $a !== '') {
                $entities[] = [
                    '@type' => 'Question',
                    'name' => $q,
                    'acceptedAnswer' => ['@type' => 'Answer', 'text' => $a],
                ];
            }
        }
        if ($entities) {
            $graph[] = [
                '@type' => 'FAQPage',
                '@id' => $pageUrl . '#faq',
                'mainEntity' => $entities,
            ];
        }
    }

    // Merge only valid custom schema entities if explicitly saved (avoiding duplicates)
    $rawSchema = trim((string) ($blog['schema_json'] ?? ''));
    if ($rawSchema !== '' && $rawSchema !== '[]') {
        $parsed = json_decode($rawSchema, true);
        if (is_array($parsed)) {
            $seenTypes = array_map(fn($n) => $n['@type'] ?? '', $graph);
            foreach ($parsed as $item) {
                if (is_array($item) && isset($item['type'], $item['json']) && is_string($item['json'])) {
                    if (($item['type'] ?? '') !== 'Custom') continue;
                    $customObj = json_decode($item['json'], true);
                    if (is_array($customObj) && !empty($customObj['@type']) && !in_array($customObj['@type'], $seenTypes, true)) {
                        unset($customObj['@context']);
                        $graph[] = $customObj;
                        $seenTypes[] = $customObj['@type'];
                    }
                }
            }
        }
    }

    return json_encode(
        ['@context' => 'https://schema.org', '@graph' => $graph],
        JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT
    ) ?: '{}';
}

function sync_all_blog_markdown_and_seo(): int {
    $rows = db()->query("SELECT * FROM blogs WHERE status='published'")->fetchAll();
    $validSlugs = [];
    foreach ($rows as $r) {
        sync_blog_markdown_file($r);
        $validSlugs[$r['slug'] . '.md'] = true;
    }
    if (is_dir(BLOG_MD_DIR)) {
        foreach (scandir(BLOG_MD_DIR) ?: [] as $f) {
            if (str_ends_with($f, '.md') && !isset($validSlugs[$f])) {
                @unlink(BLOG_MD_DIR . '/' . $f);
            }
        }
    }
    sync_seo_files();
    return count($rows);
}
