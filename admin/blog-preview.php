<?php
require_once __DIR__ . '/common.php';
require_admin();

$isEmbed = ($_GET['embed'] ?? '') === '1';
$id = (int) ($_GET['id'] ?? $_POST['id'] ?? 0);

$post = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $existingImage = '';
  if ($id > 0) {
    $s = db()->prepare('SELECT image_path FROM blogs WHERE id = ?');
    $s->execute([$id]);
    $existingImage = (string) ($s->fetchColumn() ?: '');
  }
  $categories = [
    'marketplace-guides' => 'Marketplace Guides',
    'studio-lighting' => 'Studio Lighting',
    'conversion-strategy' => 'Conversion Strategy',
  ];
  $catSlug = trim((string) ($_POST['category_slug'] ?? 'marketplace-guides'));
  $coverDataUrl = trim((string) ($_POST['cover_data_url'] ?? ''));
  $post = [
    'id' => $id,
    'title' => trim((string) ($_POST['title'] ?? '')) ?: 'Untitled Article',
    'slug' => trim((string) ($_POST['slug'] ?? '')) ?: 'untitled-article',
    'category_slug' => $catSlug,
    'category_name' => $categories[$catSlug] ?? 'Marketplace Guides',
    'read_time' => trim((string) ($_POST['read_time'] ?? '')) ?: '5 min read',
    'excerpt' => trim((string) ($_POST['excerpt'] ?? '')),
    'content' => trim((string) ($_POST['content'] ?? '')),
    'image_path' => $coverDataUrl !== '' ? $coverDataUrl : ($existingImage ?: 'assets/images/ecommerce-white.webp'),
    'image_alt' => trim((string) ($_POST['image_alt'] ?? '')),
    'image_caption' => trim((string) ($_POST['image_caption'] ?? '')),
    'status' => trim((string) ($_POST['status'] ?? 'draft')),
    'author_name' => trim((string) ($_POST['author_name'] ?? '')) ?: 'VisualNest Editorial Desk',
    'author_role' => trim((string) ($_POST['author_role'] ?? '')),
    'faqs_json' => trim((string) ($_POST['faqs_json'] ?? '[]')),
    'consultation_enabled' => isset($_POST['consultation_enabled']) ? 1 : 0,
    'consultation_heading' => trim((string) ($_POST['consultation_heading'] ?? 'Plan your next product shoot')),
    'consultation_description' => trim((string) ($_POST['consultation_description'] ?? 'Share a few details and our studio team will follow up to discuss the right next step.')),
    'consultation_button' => trim((string) ($_POST['consultation_button'] ?? 'Request Free Callback')),
    'published_at' => trim((string) ($_POST['published_at'] ?? '')) ?: date('Y-m-d H:i:s'),
  ];
} elseif ($id > 0) {
  $stmt = db()->prepare('SELECT * FROM blogs WHERE id = ? LIMIT 1');
  $stmt->execute([$id]);
  $post = $stmt->fetch() ?: null;
}

if (!$post) {
  if ($isEmbed) {
    echo '<p style="padding:24px;font-family:sans-serif;color:#fff;">Blog post not found.</p>';
    exit;
  }
  header('Location: blogs.php');
  exit;
}

$related = db()->prepare("SELECT id, title, slug, category_name, excerpt, image_path, read_time, published_at, created_at FROM blogs WHERE status='published' AND id <> ? ORDER BY is_featured DESC, COALESCE(published_at, created_at) DESC LIMIT 3");
$related->execute([(int) ($post['id'] ?? 0)]);
$relatedRows = $related->fetchAll();

$faqs = json_decode((string) ($post['faqs_json'] ?? '[]'), true);
if (!is_array($faqs)) $faqs = [];

$pubDate = $post['published_at'] ?: ($post['created_at'] ?? date('Y-m-d H:i:s'));
$dateFormatted = date('F j, Y', strtotime($pubDate));

$rawImg = (string) ($post['image_path'] ?? '');
if (str_starts_with($rawImg, 'data:') || str_starts_with($rawImg, 'http')) {
  $imgSrc = $rawImg;
} elseif ($rawImg !== '') {
  $imgSrc = BASE_PATH . '/' . ltrim($rawImg, '/');
} else {
  $imgSrc = BASE_PATH . '/assets/images/ecommerce-white.webp';
}

// Parse H2 headings for Table of Contents
$contentHtml = (string) ($post['content'] ?? '');
$tocItems = [];
$idx = 0;
$contentHtml = preg_replace_callback('/<h2([^>]*)>(.*?)<\/h2>/is', function ($m) use (&$tocItems, &$idx) {
  $idx++;
  $attrs = $m[1];
  $headingText = strip_tags($m[2]);
  if (preg_match('/id=["\']([^"\']+)["\']/i', $attrs, $idMatch)) {
    $secId = $idMatch[1];
  } else {
    $secId = 'preview-sec-' . $idx;
    $attrs .= ' id="' . e($secId) . '"';
  }
  $tocItems[] = ['id' => $secId, 'title' => $headingText];
  return '<h2' . $attrs . '>' . $m[2] . '</h2>';
}, $contentHtml);

if ($isEmbed || ($_GET['render'] ?? '') === '1'):
?>
<!DOCTYPE html>
<html lang="en" data-theme="dark-creative">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= e($post['title']) ?> | Preview</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="<?= BASE_PATH ?>/assets/css/themes.css">
  <link rel="stylesheet" href="<?= BASE_PATH ?>/assets/css/style.css">
  <link rel="stylesheet" href="<?= BASE_PATH ?>/assets/css/responsive.css">
</head>
<body data-root="" data-nav="blog">
  <div class="page-shell">
    <section class="page-hero blog-detail-hero">
      <div class="container blog-detail-hero-grid">
        <div class="blog-detail-heading">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#preview" onclick="return false;">Home</a> / <a href="#preview" onclick="return false;">Blog</a> / <span><?= e($post['category_name']) ?></span>
          </nav>
          <span class="eyebrow"><?= e($post['category_name']) ?></span>
          <h1 class="section-title"><?= e($post['title']) ?></h1>
          <p>By <strong><?= e($post['author_name']) ?></strong><?= !empty($post['author_role']) ? ' (' . e($post['author_role']) . ')' : '' ?> &middot; <?= e($dateFormatted) ?> &middot; <?= e($post['read_time']) ?></p>
          <?php if (!empty($post['excerpt'])): ?>
            <p class="blog-hero-excerpt"><?= e($post['excerpt']) ?></p>
          <?php endif; ?>
          <div class="hero-cta-group blog-detail-hero-actions">
            <a class="btn btn-primary btn-magnetic" href="#blog-reading">Read the Guide &darr;</a>
            <a class="btn btn-outline" href="#strategy-call">Request a Free Callback</a>
          </div>
        </div>
        <?php if ((int) ($post['consultation_enabled'] ?? 1) === 1): ?>
          <aside class="strategy-call-card blog-hero-enquiry" id="strategy-call" aria-label="Request a callback">
            <span class="strategy-call-eyebrow">Quick Strategy Call</span>
            <h2><?= e($post['consultation_heading'] ?: 'Plan your next product shoot') ?></h2>
            <p><?= e($post['consultation_description'] ?: 'Share a few details and our studio team will follow up to discuss the right next step.') ?></p>
            <form class="strategy-call-form" onsubmit="return false;">
              <div class="form-grid">
                <div class="form-group"><label class="form-label">Full Name *</label><input class="form-control" type="text" placeholder="Enter your full name" disabled></div>
                <div class="form-group"><label class="form-label">Email Address *</label><input class="form-control" type="email" placeholder="Enter your email address" disabled></div>
                <div class="form-group"><label class="form-label">Contact Number *</label><input class="form-control" type="tel" placeholder="Enter your contact number" disabled></div>
                <div class="form-group full"><button type="button" class="btn strategy-call-submit"><?= e($post['consultation_button'] ?: 'Request Free Callback') ?> &rarr;</button></div>
              </div>
            </form>
          </aside>
        <?php endif; ?>
      </div>
    </section>

    <section class="section blog-reading-section" id="blog-reading">
      <div class="container blog-detail-container">
        <div class="blog-reading-layout">
          <article class="blog-article">
            <figure class="blog-lead-image card">
              <img src="<?= e($imgSrc) ?>" alt="<?= e($post['image_alt'] ?: $post['title']) ?>">
              <?php if (!empty($post['image_caption'])): ?>
                <figcaption style="padding:.65rem 1rem;font-size:.85rem;color:var(--text-muted);"><?= e($post['image_caption']) ?></figcaption>
              <?php endif; ?>
            </figure>

            <section class="blog-article-section">
              <?= $contentHtml ?>
            </section>

            <?php if ($faqs): ?>
              <section class="blog-article-section blog-faq-section" id="blog-faqs">
                <span class="eyebrow">Common questions</span>
                <h2>Frequently asked questions</h2>
                <div class="faq-list">
                  <?php foreach ($faqs as $i => $faq):
                    if (empty($faq['question']) && empty($faq['answer'])) continue;
                    $isFirst = $i === 0;
                  ?>
                    <div class="faq-item <?= $isFirst ? 'open' : '' ?>">
                      <button type="button" class="faq-question" aria-expanded="<?= $isFirst ? 'true' : 'false' ?>">
                        <span><?= e($faq['question'] ?? '') ?></span>
                        <span class="faq-icon" aria-hidden="true"><?= $isFirst ? '−' : '+' ?></span>
                      </button>
                      <div class="faq-answer" <?= $isFirst ? 'style="max-height:260px;"' : '' ?>>
                        <div class="faq-answer-inner"><?= e($faq['answer'] ?? '') ?></div>
                      </div>
                    </div>
                  <?php endforeach; ?>
                </div>
              </section>
            <?php endif; ?>

            <section class="blog-detail-cta" id="blog-enquiry">
              <div class="blog-detail-cta-copy">
                <span class="eyebrow">Make your next shoot count</span>
                <h2>Planning product photography for your brand?</h2>
                <p>Tell us what you are creating and our New Delhi studio team will help shape a practical shoot plan.</p>
                <div class="service-enquiry-actions">
                  <a class="btn btn-primary btn-magnetic" href="#strategy-call">Start an Enquiry &rarr;</a>
                  <a class="btn btn-outline" href="#preview" onclick="return false;">Call 8767595464</a>
                </div>
              </div>
            </section>
          </article>

          <aside class="blog-sidebar" aria-label="Article table of contents">
            <nav class="blog-toc card" aria-label="On this page">
              <span class="eyebrow">On this page</span>
              <h2>Explore This Guide</h2>
              <div class="blog-toc-track" aria-hidden="true"><span class="blog-toc-slider"></span></div>
              <ol>
                <?php foreach ($tocItems as $t): ?>
                  <li><a href="#<?= e($t['id']) ?>"><?= e($t['title']) ?></a></li>
                <?php endforeach; ?>
                <?php if ($faqs): ?><li><a href="#blog-faqs">Frequently asked questions</a></li><?php endif; ?>
                <li><a href="#blog-enquiry">Plan a shoot</a></li>
                <?php if ($relatedRows): ?><li><a href="#related-articles">Related articles</a></li><?php endif; ?>
              </ol>
            </nav>
          </aside>
        </div>
      </div>
    </section>

    <?php if ($relatedRows): ?>
      <section class="section section-surface blog-related-section" id="related-articles">
        <div class="container">
          <div class="blog-related-heading"><span class="eyebrow">Keep exploring</span><h2 class="section-title">Related articles</h2></div>
          <div class="blog-card-grid blog-related-grid">
            <?php foreach ($relatedRows as $r):
              $rImg = !empty($r['image_path']) ? BASE_PATH . '/' . ltrim($r['image_path'], '/') : BASE_PATH . '/assets/images/ecommerce-white.webp';
              $rDate = date('F j, Y', strtotime($r['published_at'] ?: $r['created_at']));
            ?>
              <article class="blog-card blog-related-card card reveal revealed">
                <a href="blog-preview.php?id=<?= (int) $r['id'] ?>" target="_top" class="blog-card-image">
                  <img src="<?= e($rImg) ?>" alt="<?= e($r['title']) ?>">
                </a>
                <div class="blog-card-body">
                  <div class="blog-card-meta">
                    <span class="blog-category-chip"><?= e($r['category_name']) ?></span>
                    <span class="blog-date"><?= e($r['read_time']) ?></span>
                  </div>
                  <h3 class="blog-card-title"><a href="blog-preview.php?id=<?= (int) $r['id'] ?>" target="_top"><?= e($r['title']) ?></a></h3>
                  <p class="blog-card-excerpt"><?= e($r['excerpt']) ?></p>
                  <div class="blog-card-footer">
                    <span class="blog-author"><?= e($rDate) ?></span>
                    <a class="btn btn-primary btn-sm blog-read-more" href="blog-preview.php?id=<?= (int) $r['id'] ?>" target="_top">Read More &rarr;</a>
                  </div>
                </div>
              </article>
            <?php endforeach; ?>
          </div>
        </div>
      </section>
    <?php endif; ?>
  </div>
  <script>
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.faq-question');
      if (!btn) return;
      var item = btn.closest('.faq-item');
      var ans = item && item.querySelector('.faq-answer');
      var isOpen = item && item.classList.contains('open');
      if (!item || !ans) return;
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      var icon = btn.querySelector('.faq-icon');
      if (icon) icon.textContent = !isOpen ? '−' : '+';
      ans.style.maxHeight = !isOpen ? ans.scrollHeight + 'px' : null;
    });

    (function initPreviewToc() {
      var toc = document.querySelector('.blog-toc');
      var tocLinks = toc ? Array.from(toc.querySelectorAll('a[href^="#"]')) : [];
      var tocSlider = toc && toc.querySelector('.blog-toc-slider');
      var tocTargets = tocLinks
        .map(function (link) {
          var href = link.getAttribute('href');
          var target = href ? document.getElementById(href.slice(1)) : null;
          if (target && !target.style.scrollMarginTop) target.style.scrollMarginTop = '2rem';
          return target ? { link: link, target: target } : null;
        })
        .filter(Boolean);

      function setActiveTocLink(activeTarget) {
        if (!toc || !tocSlider) return;
        var activeItem = tocTargets.find(function (item) { return item.target === activeTarget; });
        if (!activeItem) return;
        tocLinks.forEach(function (link) {
          var isActive = link === activeItem.link;
          link.classList.toggle('active', isActive);
          if (isActive) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
        var linkRect = activeItem.link.getBoundingClientRect();
        var trackRect = tocSlider.parentElement.getBoundingClientRect();
        var sliderHeight = Math.max(28, linkRect.height - 10);
        var offset = linkRect.top - trackRect.top + 5;
        tocSlider.style.height = sliderHeight + 'px';
        tocSlider.style.transform = 'translateY(' + offset + 'px)';
      }

      if (tocTargets.length) {
        var scrollFrame = 0;
        var updateActiveTocLink = function () {
          window.cancelAnimationFrame(scrollFrame);
          scrollFrame = window.requestAnimationFrame(function () {
            var marker = window.innerHeight * 0.28;
            var activeTarget = tocTargets[0].target;
            tocTargets.forEach(function (item) {
              if (item.target.getBoundingClientRect().top <= marker) {
                activeTarget = item.target;
              }
            });
            setActiveTocLink(activeTarget);
          });
        };
        window.addEventListener('scroll', updateActiveTocLink, { passive: true });
        window.addEventListener('resize', updateActiveTocLink);
        tocLinks.forEach(function (link) {
          link.addEventListener('click', function (e) {
            var href = link.getAttribute('href');
            var target = href ? document.getElementById(href.slice(1)) : null;
            if (target) {
              e.preventDefault();
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              setActiveTocLink(target);
            }
          });
        });
        updateActiveTocLink();
      }
    })();
  </script>
</body>
</html>
<?php
exit;
endif;

layout_start('Article Preview');
?>
<section class="panel" style="margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
  <div class="toolbar" style="margin:0;">
    <a class="button secondary" href="blogs.php">&larr; Back to All Blogs</a>
    <a class="button secondary" href="blog-create.php?id=<?= (int) $post['id'] ?>">Edit Article</a>
  </div>
  <span class="badge">In-Admin Live Preview &middot; <?= e(ucfirst($post['status'])) ?></span>
</section>
<div class="panel" style="padding:0;overflow:hidden;">
  <iframe src="blog-preview.php?id=<?= (int) $post['id'] ?>&amp;render=1" title="Blog Article Preview" style="width:100%;min-height:82vh;border:0;display:block;background:#070b14;"></iframe>
</div>
<?php layout_end(); ?>
