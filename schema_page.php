<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/schema_renderer.php';

$page = trim((string) ($_GET['page'] ?? 'index'));
$slug = trim((string) ($_GET['slug'] ?? ''));

$allowedPages = [
    'index' => 'index.html',
    'about' => 'about.html',
    'studio' => 'studio.html',
    'portfolio' => 'portfolio.html',
    'services' => 'services.html',
    'contact' => 'contact.html',
    'blog' => 'blog.html',
    'blog-detail' => 'blog-details.html',
    'product-photography' => 'product-photography.html',
    'ecommerce-photography' => 'ecommerce-photography.html',
    'fashion-photography' => 'fashion-photography.html',
    'jewellery-photography' => 'jewellery-photography.html',
    'food-photography' => 'food-photography.html',
    'lifestyle-photography' => 'lifestyle-photography.html',
    '360-degree-product-photography' => '360-degree-product-photography.html',
    'photo-editing-retouching' => 'photo-editing-retouching.html',
    'white-background-photography' => 'white-background-photography.html',
];

if (!isset($allowedPages[$page])) {
    http_response_code(404);
    echo 'Not Found';
    exit;
}

$file = __DIR__ . '/' . $allowedPages[$page];
if (!is_file($file)) {
    http_response_code(404);
    echo 'Not Found';
    exit;
}

$html = (string) file_get_contents($file);
$jsonLd = schema_generate_for_page($page, $html, $slug);
$rendered = schema_inject_into_html($html, $jsonLd);

header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Schema-Source: php-dynamic');
echo $rendered;
