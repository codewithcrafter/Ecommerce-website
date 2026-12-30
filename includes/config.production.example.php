<?php
/**
 * Hostinger production DB secret template.
 * Copy this file to ONE of these locations on Hostinger and set your real password:
 *   1. Outside public_html (recommended): ../ecomshoot-db.env.php
 *   2. Inside includes/ (blocked by .htaccess): includes/config.production.php
 *
 * NEVER commit the real password to Git.
 */
return [
    'APP_ENV' => 'production',
    'DB_HOST' => 'srv1328.hstgr.io',
    'DB_PORT' => 3306,
    'DB_NAME' => 'u555726154_ecomm',
    'DB_USER' => 'u555726154_ecommshoot',
    'DB_PASS' => 'REPLACE_WITH_YOUR_HOSTINGER_DB_PASSWORD',
    'BASE_PATH' => '',
];
