<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/database.php';
require_once __DIR__ . '/includes/auth.php';

if (is_file(INSTALL_LOCK)) {
    header('Location: ' . BASE_PATH . '/admin/setup.php');
    exit;
}

$checks = [
    'PHP 8.0 or newer' => version_compare(PHP_VERSION, '8.0.0', '>='),
    'PDO MySQL extension' => extension_loaded('pdo_mysql'),
    'File upload validation extension' => extension_loaded('fileinfo'),
    'Multibyte string extension' => extension_loaded('mbstring'),
];
$messages = [];
$success = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    try {
        foreach ($checks as $name => $ok) if (!$ok) throw new RuntimeException($name . ' is required.');
        if (!is_dir(UPLOAD_DIR) && !mkdir(UPLOAD_DIR, 0755, true) && !is_dir(UPLOAD_DIR)) throw new RuntimeException('Could not create uploads/blog.');
        if (!is_writable(UPLOAD_DIR)) throw new RuntimeException('The uploads/blog folder is not writable by Apache.');
        if (!is_writable(__DIR__ . '/includes')) throw new RuntimeException('The includes folder must be writable once to lock the installer.');
        ensure_database_and_schema();
        if (!required_tables_exist()) throw new RuntimeException('Not all required tables were created.');
        if (file_put_contents(INSTALL_LOCK, 'Installed ' . date(DATE_ATOM), LOCK_EX) === false) throw new RuntimeException('Database is ready, but the installer lock could not be written. Restrict includes/installed.lock and run installation again.');
        $success = true;
        $messages[] = 'Database and tables are ready. No existing records were deleted.';
    } catch (Throwable $e) {
        $messages[] = $e instanceof PDOException ? 'MySQL connection/setup failed: ' . $e->getMessage() : $e->getMessage();
    }
}
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Project installation</title><link rel="stylesheet" href="<?=e(BASE_PATH)?>/admin/admin.css"></head><body><main class="main" style="margin:7vh auto;max-width:720px"><section class="panel"><p class="muted">XAMPP INSTALLATION</p><h1>Set up the website database</h1><p>This safe installer creates missing project tables and preserves existing records. Database connection settings are read from <code>includes/config.php</code>.</p><?php foreach($checks as $name=>$ok):?><p><?= $ok ? '✓' : '✗' ?> <?=e($name)?><?=$name==='PHP 8.0 or newer'?' ('.e(PHP_VERSION).')':''?></p><?php endforeach;?><?php foreach($messages as $message):?><p class="<?= $success?'success':'error' ?>"><?=e($message)?></p><?php endforeach;?><?php if($success):?><p><a class="button" href="<?=e(BASE_PATH)?>/admin/setup.php">Create the first admin account</a></p><?php else:?><form method="post"><input type="hidden" name="csrf" value="<?=e(csrf_token())?>"><button>Check connection and install</button></form><?php endif;?></section></main></body></html>
