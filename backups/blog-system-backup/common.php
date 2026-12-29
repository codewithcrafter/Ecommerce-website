<?php
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';

function layout_start(string $title): void {
  $token = csrf_token();
  $current = basename($_SERVER['PHP_SELF'] ?? 'index.php');
  $navItems = [
    [
      'file' => 'index.php',
      'label' => 'Overview',
      'icon' => '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    ],
    [
      'file' => 'leads.php',
      'label' => 'Lead Management',
      'icon' => '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    ],
    [
      'file' => 'blogs.php',
      'label' => 'Blog Posts',
      'icon' => '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    ],
  ];
  echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . e($title) . ' · VisualNest Admin</title><link rel="icon" type="image/svg+xml" href="' . BASE_PATH . '/assets/images/visualnest-mark.svg"><link rel="stylesheet" href="' . BASE_PATH . '/admin/admin.css"></head><body>';
  echo '<aside class="sidebar"><a class="brand" href="index.php"><img src="' . BASE_PATH . '/assets/images/visualnest-mark.svg" alt=""><span>VisualNest <small>Studio Admin</small></span></a><nav aria-label="Admin Navigation">';
  foreach ($navItems as $item) {
    $active = ($current === $item['file'] || ($current === 'dashboard.php' && $item['file'] === 'index.php')) ? ' class="active"' : '';
    echo '<a href="' . $item['file'] . '"' . $active . '>' . $item['icon'] . '<span>' . e($item['label']) . '</span></a>';
  }
  echo '</nav><form method="post" action="logout.php"><input type="hidden" name="csrf" value="' . e($token) . '"><button class="logout"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg><span>Log out</span></button></form></aside>';
  echo '<main class="main"><header class="topbar"><div><p class="muted">VISUALNEST / ' . strtoupper(e($title)) . '</p><h1>' . e($title) . '</h1></div><div class="topbar-actions"><span class="admin-tag">' . e($_SESSION['admin_username'] ?? 'Admin') . '</span><form method="post" action="logout.php" style="margin:0;"><input type="hidden" name="csrf" value="' . e($token) . '"><button class="secondary" type="submit">Log out</button></form></div></header>';
}

function layout_end(): void {
  echo '</main></body></html>';
}
