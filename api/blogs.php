<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';
require_once __DIR__ . '/../includes/blog_markdown.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');

try {
    $slug = trim((string)($_GET['slug'] ?? ''));
    $isPreview = (($_GET['preview'] ?? '') === '1') && !empty($_SESSION['admin_id']);
    $cols = 'id, title, slug, category_slug, category_name, tags, read_time, excerpt, content, image_path, image_alt, image_caption, status, is_featured, author_name, author_role, author_image, author_bio, meta_title, meta_keywords, meta_description, canonical_url, faqs_json, schema_type, schema_json, consultation_enabled, consultation_heading, consultation_description, consultation_button, published_at, updated_at, created_at';
    $related = [];

    if ($slug !== '') {
        $whereStatus = $isPreview ? '' : "status='published' AND ";
        $stmt = db()->prepare("SELECT {$cols} FROM blogs WHERE {$whereStatus}slug=? LIMIT 1");
        $stmt->execute([$slug]);
        $posts = $stmt->fetchAll();

        $relStmt = db()->prepare("SELECT {$cols} FROM blogs WHERE status='published' AND slug<>? ORDER BY is_featured DESC, COALESCE(published_at, created_at) DESC, id DESC LIMIT 3");
        $relStmt->execute([$slug]);
        $related = $relStmt->fetchAll();
    } else {
        $posts = db()->query("SELECT {$cols} FROM blogs WHERE status='published' ORDER BY is_featured DESC, COALESCE(published_at, created_at) DESC, id DESC")->fetchAll();
    }

    foreach ($posts as &$p) {
        $p['canonical_url'] = normalize_canonical_blog_url($p);
        $p['schema_json_ld'] = build_blog_schema_json_ld($p);
    }
    unset($p);
    foreach ($related as &$r) {
        $r['canonical_url'] = normalize_canonical_blog_url($r);
    }
    unset($r);

    echo json_encode(['posts' => $posts, 'related' => $related], JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
} catch (Throwable $e) {
    error_log($e->getMessage());
    http_response_code(503);
    echo json_encode(['error' => 'Journal is temporarily unavailable.']);
}
