<?php
declare(strict_types=1);

/**
 * Environment-based database configuration.
 * - Local XAMPP: automatically uses 127.0.0.1:3306 / ecomshoots_db / root / ''
 * - Hostinger Production: automatically uses srv1328.hstgr.io:3306 / u555726154_ecomm / u555726154_ecommshoot
 *
 * Supply DB_PASS securely in production via ONE of (in priority order):
 * 1. Server environment variable: DB_PASS (and optionally DB_HOST, DB_PORT, DB_NAME, DB_USER, BASE_PATH)
 * 2. Protected file OUTSIDE public_html: dirname(__DIR__, 2) . '/ecomshoot-db.env.php'
 * 3. Protected file inside includes/: __DIR__ . '/config.production.php' (blocked by .htaccess)
 */

$__envFileOverrides = [];
foreach ([dirname(__DIR__, 2) . '/ecomshoot-db.env.php', __DIR__ . '/config.production.php'] as $__cfgFile) {
    if (is_file($__cfgFile)) {
        $loaded = require $__cfgFile;
        if (is_array($loaded)) {
            $__envFileOverrides = array_merge($__envFileOverrides, $loaded);
        }
        break;
    }
}

$__cfg = static function (string $key, $default) use ($__envFileOverrides) {
    $envVal = getenv($key);
    if ($envVal !== false && $envVal !== '') {
        return $envVal;
    }
    if (array_key_exists($key, $__envFileOverrides) && $__envFileOverrides[$key] !== null && $__envFileOverrides[$key] !== '') {
        return $__envFileOverrides[$key];
    }
    return $default;
};

$__hostHeader = strtolower((string) ($_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'] ?? ''));
$__hostOnly = explode(':', $__hostHeader)[0];
$__forcedEnv = strtolower((string) $__cfg('APP_ENV', ''));

if ($__forcedEnv === 'production') {
    $__isLocal = false;
} elseif ($__forcedEnv === 'local') {
    $__isLocal = true;
} else {
    $__isLocal = (
        $__hostOnly === '' ||
        $__hostOnly === 'localhost' ||
        $__hostOnly === '127.0.0.1' ||
        $__hostOnly === '::1' ||
        str_ends_with($__hostOnly, '.local')
    );
}

if ($__isLocal) {
    define('APP_ENV', 'local');
    define('DB_HOST', (string) $__cfg('DB_HOST', '127.0.0.1'));
    define('DB_PORT', (int) $__cfg('DB_PORT', 3306));
    define('DB_NAME', (string) $__cfg('DB_NAME', 'ecomshoots_db'));
    define('DB_USER', (string) $__cfg('DB_USER', 'root'));
    define('DB_PASS', (string) $__cfg('DB_PASS', ''));
    define('BASE_PATH', (string) $__cfg('BASE_PATH', '/product-photography-agency'));
} else {
    define('APP_ENV', 'production');
    define('DB_HOST', (string) $__cfg('DB_HOST', 'srv1328.hstgr.io'));
    define('DB_PORT', (int) $__cfg('DB_PORT', 3306));
    define('DB_NAME', (string) $__cfg('DB_NAME', 'u555726154_ecomm'));
    define('DB_USER', (string) $__cfg('DB_USER', 'u555726154_ecommshoot'));
    define('DB_PASS', (string) $__cfg('DB_PASS', ''));
    define('BASE_PATH', (string) $__cfg('BASE_PATH', ''));
}

const UPLOAD_DIR = __DIR__ . '/../uploads/blog';
const INSTALL_LOCK = __DIR__ . '/installed.lock';

unset($__envFileOverrides, $__cfgFile, $__cfg, $__hostHeader, $__hostOnly, $__forcedEnv, $__isLocal);
