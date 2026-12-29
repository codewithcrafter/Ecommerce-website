<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/db.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
try {
    $slug = trim((string)($_GET['slug'] ?? ''));
    $related = [];
    if ($slug !== '') {
        $stmt = db()->prepare("SELECT title,slug,excerpt,content,image_path,published_at FROM blogs WHERE status='published' AND slug=? LIMIT 1");
        $stmt->execute([$slug]);
        $posts = $stmt->fetchAll();
        $relatedStmt = db()->prepare("SELECT title,slug,excerpt,content,image_path,published_at FROM blogs WHERE status='published' AND slug<>? ORDER BY published_at DESC,id DESC LIMIT 3");
        $relatedStmt->execute([$slug]);
        $related = $relatedStmt->fetchAll();
    } else {
        $posts = db()->query("SELECT title,slug,excerpt,content,image_path,published_at FROM blogs WHERE status='published' ORDER BY published_at DESC, id DESC")->fetchAll();
    }
    echo json_encode(['posts'=>$posts,'related'=>$related], JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
} catch (Throwable $e) {
    error_log($e->getMessage());
    http_response_code(503);
    echo json_encode(['error'=>'Journal is temporarily unavailable.']);
}
