<?php
require_once __DIR__ . '/common.php';
require_admin();

$counts = [];
$counts['blogs'] = (int) db()->query('SELECT COUNT(*) FROM blogs')->fetchColumn();
$counts['published'] = (int) db()->query("SELECT COUNT(*) FROM blogs WHERE status='published'")->fetchColumn();
$counts['leads'] = (int) db()->query('SELECT COUNT(*) FROM leads')->fetchColumn();
$counts['pending'] = (int) db()->query("SELECT COUNT(*) FROM leads WHERE status IN ('new','contacted','in_progress')")->fetchColumn();

layout_start('Overview');
?>
<section class="cards">
  <div class="card stat-card">
    <div><span>Total Leads</span><strong><?= $counts['leads'] ?></strong></div>
    <div class="stat-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
  </div>
  <div class="card stat-card">
    <div><span>Pending Leads</span><strong><?= $counts['pending'] ?></strong></div>
    <div class="stat-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
  </div>
  <div class="card stat-card">
    <div><span>Total Blog Posts</span><strong><?= $counts['blogs'] ?></strong></div>
    <div class="stat-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
  </div>
  <div class="card stat-card">
    <div><span>Published Blogs</span><strong><?= $counts['published'] ?></strong></div>
    <div class="stat-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg></div>
  </div>
</section>
<section class="panel">
  <h2>Studio Workspace</h2>
  <p style="color:var(--text-secondary);margin:0 0 18px;">Manage incoming project leads and published studio journal articles from one place.</p>
  <div class="toolbar" style="margin-bottom:0;">
    <a class="button" href="leads.php">Open Lead Management</a>
    <a class="button secondary" href="blogs.php">Manage Blog Posts</a>
  </div>
</section>
<?php layout_end(); ?>
