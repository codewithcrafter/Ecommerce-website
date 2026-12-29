<?php
require_once __DIR__ . '/config.php';
if (session_status() !== PHP_SESSION_ACTIVE) {
    ini_set('session.use_strict_mode', '1');
    session_set_cookie_params(['httponly'=>true, 'samesite'=>'Lax', 'secure'=>!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off']);
    session_start();
}
function require_admin(): void { if (empty($_SESSION['admin_id'])) { header('Location: '.BASE_PATH.'/admin/login.php'); exit; } }
function csrf_token(): string { if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32)); return $_SESSION['csrf']; }
function csrf_check(): void { $provided=(string)($_SERVER['HTTP_X_CSRF_TOKEN']??$_POST['csrf']??''); $expected=(string)($_SESSION['csrf']??''); if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($expected==='' || $provided==='' || !hash_equals($expected,$provided))) { http_response_code(403); exit('Invalid request token.'); } }
function e($value): string { return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
