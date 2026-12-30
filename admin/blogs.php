<?php
require_once __DIR__ . '/common.php';
require_once __DIR__ . '/../includes/blog_markdown.php';
require_admin();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $id = (int) ($_POST['id'] ?? 0);
  $action = $_POST['action'] ?? '';
  if ($id > 0 && $action === 'toggle_featured') {
    $pdo = db();
    $pdo->beginTransaction();
    try {
      $curStmt = $pdo->prepare('SELECT is_featured FROM blogs WHERE id = ? FOR UPDATE');
      $curStmt->execute([$id]);
      $currentlyFeatured = (int) ($curStmt->fetchColumn() ?: 0);
      if ($currentlyFeatured === 1) {
        $pdo->prepare('UPDATE blogs SET is_featured = 0 WHERE id = ?')->execute([$id]);
      } else {
        $pdo->exec('UPDATE blogs SET is_featured = 0 WHERE is_featured = 1');
        $pdo->prepare('UPDATE blogs SET is_featured = 1 WHERE id = ?')->execute([$id]);
      }
      $pdo->commit();
    } catch (Throwable $e) {
      if ($pdo->inTransaction()) $pdo->rollBack();
      throw $e;
    }
  } elseif ($id > 0 && $action === 'delete') {
    $stmt = db()->prepare('SELECT slug, image_path, author_image FROM blogs WHERE id = ?');
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    $del = db()->prepare('DELETE FROM blogs WHERE id = ?');
    $del->execute([$id]);
    if (!empty($row['slug'])) {
      delete_blog_markdown_file((string) $row['slug']);
    }
    sync_seo_files();
    foreach (['image_path', 'author_image'] as $col) {
      $img = $row[$col] ?? '';
      if (is_string($img) && str_starts_with($img, 'uploads/blog/') && is_file(__DIR__ . '/../' . $img)) {
        @unlink(__DIR__ . '/../' . $img);
      }
    }
  }
  $qs = $_SERVER['QUERY_STRING'] ?? '';
  header('Location: blogs.php' . ($qs !== '' ? '?' . $qs : ''));
  exit;
}

$stats = [
  'total' => (int) db()->query('SELECT COUNT(*) FROM blogs')->fetchColumn(),
  'published' => (int) db()->query("SELECT COUNT(*) FROM blogs WHERE status='published'")->fetchColumn(),
  'drafts' => (int) db()->query("SELECT COUNT(*) FROM blogs WHERE status IN ('draft','scheduled')")->fetchColumn(),
];

$categories = db()->query("SELECT DISTINCT category_slug, category_name FROM blogs WHERE category_slug <> '' ORDER BY category_name ASC")->fetchAll();

$q = trim((string) ($_GET['q'] ?? ''));
$cat = trim((string) ($_GET['category'] ?? ''));
$status = trim((string) ($_GET['status'] ?? ''));
$featured = trim((string) ($_GET['featured'] ?? ''));
$sort = ($_GET['sort'] ?? 'newest') === 'oldest' ? 'oldest' : 'newest';
$page = max(1, (int) ($_GET['page'] ?? 1));
$perPage = 9;

$where = [];
$args = [];
if ($q !== '') {
  $where[] = '(title LIKE ? OR slug LIKE ? OR author_name LIKE ?)';
  $args[] = '%' . $q . '%';
  $args[] = '%' . $q . '%';
  $args[] = '%' . $q . '%';
}
if ($cat !== '') {
  $where[] = 'category_slug = ?';
  $args[] = $cat;
}
if (in_array($status, ['published', 'draft', 'scheduled'], true)) {
  $where[] = 'status = ?';
  $args[] = $status;
}
if ($featured === '1' || $featured === '0') {
  $where[] = 'is_featured = ?';
  $args[] = (int) $featured;
}

$whereSql = $where ? ' WHERE ' . implode(' AND ', $where) : '';
$countStmt = db()->prepare('SELECT COUNT(*) FROM blogs' . $whereSql);
$countStmt->execute($args);
$totalFiltered = (int) $countStmt->fetchColumn();
$totalPages = max(1, (int) ceil($totalFiltered / $perPage));
$page = min($page, $totalPages);
$offset = ($page - 1) * $perPage;

$orderSql = $sort === 'oldest' ? 'ORDER BY COALESCE(published_at, created_at) ASC, id ASC' : 'ORDER BY COALESCE(published_at, created_at) DESC, id DESC';
$listStmt = db()->prepare("SELECT * FROM blogs{$whereSql} {$orderSql} LIMIT {$perPage} OFFSET {$offset}");
$listStmt->execute($args);
$blogs = $listStmt->fetchAll();

layout_start('All Blogs', '<a class="button" href="blog-create.php">+ Create Blog</a>');
?>
<section class="cards">
  <div class="card stat-card">
    <div><span>Total Blogs</span><strong><?= $stats['total'] ?></strong></div>
    <div class="stat-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
  </div>
  <div class="card stat-card">
    <div><span>Published Blogs</span><strong><?= $stats['published'] ?></strong></div>
    <div class="stat-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg></div>
  </div>
  <div class="card stat-card">
    <div><span>Drafts &amp; Scheduled</span><strong><?= $stats['drafts'] ?></strong></div>
    <div class="stat-icon"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></div>
  </div>
</section>

<section class="panel" style="margin-bottom:22px;">
  <form class="toolbar" method="get" style="margin-bottom:0;">
    <input type="search" name="q" value="<?= e($q) ?>" placeholder="Search blog title or author...">
    <select name="category">
      <option value="">All Categories</option>
      <?php foreach ($categories as $c): ?>
        <option value="<?= e($c['category_slug']) ?>" <?= $cat === $c['category_slug'] ? 'selected' : '' ?>><?= e($c['category_name']) ?></option>
      <?php endforeach; ?>
    </select>
    <select name="status">
      <option value="">All Statuses</option>
      <option value="published" <?= $status === 'published' ? 'selected' : '' ?>>Published</option>
      <option value="draft" <?= $status === 'draft' ? 'selected' : '' ?>>Draft</option>
      <option value="scheduled" <?= $status === 'scheduled' ? 'selected' : '' ?>>Scheduled</option>
    </select>
    <select name="featured">
      <option value="">Featured &amp; Standard</option>
      <option value="1" <?= $featured === '1' ? 'selected' : '' ?>>Featured Only</option>
      <option value="0" <?= $featured === '0' ? 'selected' : '' ?>>Non-Featured</option>
    </select>
    <select name="sort">
      <option value="newest" <?= $sort === 'newest' ? 'selected' : '' ?>>Newest First</option>
      <option value="oldest" <?= $sort === 'oldest' ? 'selected' : '' ?>>Oldest First</option>
    </select>
    <button type="submit">Apply</button>
    <a class="button secondary" href="blogs.php">Reset</a>
  </form>
</section>

<section class="blog-admin-grid">
  <?php foreach ($blogs as $b):
    $thumb = !empty($b['image_path']) ? BASE_PATH . '/' . ltrim($b['image_path'], '/') : BASE_PATH . '/assets/images/ecommerce-white.webp';
    $publicUrl = BASE_PATH . '/blog/' . rawurlencode($b['slug']);
    $previewUrl = BASE_PATH . '/blog/' . rawurlencode($b['slug']) . '?preview=1';
    $pubDate = $b['published_at'] ?: $b['created_at'];
    $dateStr = date('M j, Y', strtotime($pubDate));
    $statusClass = $b['status'] === 'published' ? 'pill-published' : ($b['status'] === 'scheduled' ? 'pill-scheduled' : 'pill-draft');
  ?>
    <article class="blog-admin-card">
      <div class="blog-admin-thumb">
        <img src="<?= e($thumb) ?>" alt="<?= e($b['image_alt'] ?: $b['title']) ?>">
        <div class="blog-admin-badges">
          <span class="pill-badge <?= $statusClass ?>"><?= e(ucfirst($b['status'])) ?></span>
          <?php if ((int) $b['is_featured'] === 1): ?>
            <span class="pill-badge pill-featured">&#9733; Featured</span>
          <?php endif; ?>
        </div>
      </div>
      <div class="blog-admin-body">
        <div class="blog-admin-meta">
          <span><?= e($b['category_name']) ?></span>
          <span>&middot;</span>
          <span><?= e($dateStr) ?></span>
          <span>&middot;</span>
          <span><?= e($b['author_name']) ?></span>
        </div>
        <h3 class="blog-admin-title"><?= e($b['title']) ?></h3>
        <div class="blog-admin-actions">
          <a class="icon-action-btn" href="blog-preview.php?id=<?= (int) $b['id'] ?>" title="Preview full article in Admin" aria-label="Preview full article in Admin">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </a>
          <a class="icon-action-btn" href="<?= e($b['status'] === 'published' ? $publicUrl : $previewUrl) ?>" target="_blank" rel="noopener noreferrer" title="Open public blog page" aria-label="Open public blog page">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
          <a class="icon-action-btn" href="blog-create.php?id=<?= (int) $b['id'] ?>" title="Edit blog" aria-label="Edit blog">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </a>
          <form method="post" style="display:inline;">
            <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
            <input type="hidden" name="id" value="<?= (int) $b['id'] ?>">
            <input type="hidden" name="action" value="toggle_featured">
            <button type="submit" class="icon-action-btn <?= (int) $b['is_featured'] === 1 ? 'is-featured' : '' ?>" title="<?= (int) $b['is_featured'] === 1 ? 'Unmark Featured' : 'Mark as Featured' ?>" aria-label="Toggle Featured">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="<?= (int) $b['is_featured'] === 1 ? 'currentColor' : 'none' ?>" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </button>
          </form>
          <form method="post" style="display:inline;" onsubmit="return confirm('Delete this blog post permanently?');">
            <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
            <input type="hidden" name="id" value="<?= (int) $b['id'] ?>">
            <input type="hidden" name="action" value="delete">
            <button type="submit" class="icon-action-btn is-danger" title="Delete blog" aria-label="Delete blog">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </form>
        </div>
      </div>
    </article>
  <?php endforeach; ?>
</section>

<?php if (!$blogs): ?>
  <div class="panel empty" style="margin-top:20px;">No blog posts match your filters. <a href="blog-create.php" style="color:var(--accent-hover);">Create your first blog post</a>.</div>
<?php endif; ?>

<?php if ($totalPages > 1): ?>
  <nav class="pagination" aria-label="Pagination">
    <?php for ($i = 1; $i <= $totalPages; $i++):
      $params = array_merge($_GET, ['page' => $i]);
      $href = 'blogs.php?' . http_build_query($params);
    ?>
      <a class="button <?= $i === $page ? '' : 'secondary' ?>" href="<?= e($href) ?>"><?= $i ?></a>
    <?php endfor; ?>
  </nav>
<?php endif; ?>

<div class="modal-backdrop" id="blogModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="blogModalTitle">
  <div class="modal-card">
    <div class="modal-head">
      <div>
        <p class="muted" style="margin:0;">BLOG DETAILS</p>
        <h2 id="blogModalTitle" style="margin:2px 0 0;">Article Summary</h2>
      </div>
      <button type="button" class="secondary" id="closeBlogModal">Close</button>
    </div>
    <div class="modal-grid">
      <div class="modal-field" style="grid-column:1/-1;"><span>Title</span><p id="bmTitle"></p></div>
      <div class="modal-field"><span>Category</span><p id="bmCategory"></p></div>
      <div class="modal-field"><span>Status</span><p id="bmStatus"></p></div>
      <div class="modal-field"><span>Author</span><p id="bmAuthor"></p></div>
      <div class="modal-field"><span>Date</span><p id="bmDate"></p></div>
      <div class="modal-field" style="grid-column:1/-1;"><span>Slug</span><p id="bmSlug"></p></div>
      <div class="modal-field" style="grid-column:1/-1;"><span>Excerpt</span><p id="bmExcerpt"></p></div>
    </div>
  </div>
</div>

<script>
(function () {
  var modal = document.getElementById('blogModal');
  var closeBtn = document.getElementById('closeBlogModal');
  if (!modal) return;
  document.querySelectorAll('.view-blog-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('bmTitle').textContent = btn.dataset.title || '—';
      document.getElementById('bmCategory').textContent = btn.dataset.category || '—';
      document.getElementById('bmStatus').textContent = btn.dataset.status || '—';
      document.getElementById('bmAuthor').textContent = btn.dataset.author || '—';
      document.getElementById('bmDate').textContent = btn.dataset.date || '—';
      document.getElementById('bmSlug').textContent = '/blog/' + (btn.dataset.slug || '');
      document.getElementById('bmExcerpt').textContent = btn.dataset.excerpt || '—';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });
  function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
})();
</script>
<?php layout_end(); ?>
