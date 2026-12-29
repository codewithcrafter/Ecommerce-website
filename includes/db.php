<?php
require_once __DIR__ . '/config.php';
function db(): PDO {
    static $pdo;
    if (!$pdo) $pdo = new PDO('mysql:host='.DB_HOST.';port='.DB_PORT.';dbname='.DB_NAME.';charset=utf8mb4', DB_USER, DB_PASS, [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES=>false]);
    return $pdo;
}

function server_db(): PDO {
    static $pdo;
    if (!$pdo) $pdo = new PDO('mysql:host='.DB_HOST.';port='.DB_PORT.';charset=utf8mb4', DB_USER, DB_PASS, [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES=>false]);
    return $pdo;
}

function schema_statements(): array {
    return [
        "CREATE TABLE IF NOT EXISTS admin_users (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, username VARCHAR(80) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
        "CREATE TABLE IF NOT EXISTS blogs (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, title VARCHAR(200) NOT NULL, slug VARCHAR(220) NOT NULL UNIQUE, excerpt TEXT NULL, content MEDIUMTEXT NOT NULL, image_path VARCHAR(255) NULL, status ENUM('draft','published') NOT NULL DEFAULT 'draft', created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, published_at DATETIME NULL, INDEX idx_blogs_status_published (status,published_at)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
        "CREATE TABLE IF NOT EXISTS contacts (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, full_name VARCHAR(120) NOT NULL, email VARCHAR(150) NOT NULL, phone VARCHAR(30) NOT NULL, company_name VARCHAR(150) NULL, message TEXT NOT NULL, page_url VARCHAR(255) NULL, is_read TINYINT(1) NOT NULL DEFAULT 0, submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_contacts_submitted (submitted_at), INDEX idx_contacts_read (is_read)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
        "CREATE TABLE IF NOT EXISTS leads (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, full_name VARCHAR(120) NOT NULL, email VARCHAR(150) NOT NULL, phone VARCHAR(30) NOT NULL, company_name VARCHAR(150) NULL, photography_service VARCHAR(150) NULL, product_category VARCHAR(120) NULL, number_of_products INT UNSIGNED NULL, project_budget VARCHAR(80) NULL, preferred_date DATE NULL, project_details TEXT NULL, source_form VARCHAR(40) NOT NULL DEFAULT 'lead', page_url VARCHAR(255) NULL, status ENUM('new','contacted','in_progress','completed','qualified','converted','closed') NOT NULL DEFAULT 'new', submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, INDEX idx_leads_submitted (submitted_at), INDEX idx_leads_status (status)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
    ];
}

function ensure_database_and_schema(): void {
    if (!preg_match('/^[a-zA-Z0-9_]+$/', DB_NAME)) throw new RuntimeException('Invalid database name.');
    server_db()->exec('CREATE DATABASE IF NOT EXISTS `'.DB_NAME.'` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    foreach (schema_statements() as $sql) db()->exec($sql);
    $legacy = db()->query("SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name='admins'");
    if ((int)$legacy->fetchColumn() > 0) db()->exec('INSERT IGNORE INTO admin_users (id,username,password_hash,created_at) SELECT id,username,password_hash,created_at FROM admins');
    db()->exec("ALTER TABLE leads MODIFY status ENUM('new','contacted','in_progress','completed','qualified','converted','closed') NOT NULL DEFAULT 'new'");
}

function required_tables_exist(): bool {
    $rows=db()->query("SELECT table_name FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name IN ('admin_users','blogs','contacts','leads')")->fetchAll(PDO::FETCH_COLUMN);
    return count($rows) === 4;
}
