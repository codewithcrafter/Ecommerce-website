<?php
require_once __DIR__ . '/common.php';
require_once __DIR__ . '/../includes/blog_markdown.php';
require_admin();

$categories = [
  'marketplace-guides' => 'Marketplace Guides',
  'studio-lighting' => 'Studio Lighting',
  'conversion-strategy' => 'Conversion Strategy',
];

function upload_blog_image(string $field, ?string &$error): ?string {
  if (!isset($_FILES[$field]) || $_FILES[$field]['error'] === UPLOAD_ERR_NO_FILE) {
    return null;
  }
  $file = $_FILES[$field];
  if ($file['error'] !== UPLOAD_ERR_OK || $file['size'] > 5 * 1024 * 1024) {
    $error = 'Image upload failed or exceeds the 5 MB limit.';
    return null;
  }
  $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
  $ext = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'][$mime] ?? null;
  if (!$ext || !@getimagesize($file['tmp_name'])) {
    $error = 'Upload a valid JPEG, PNG, or WebP image.';
    return null;
  }
  if (!is_dir(UPLOAD_DIR) && !mkdir(UPLOAD_DIR, 0755, true) && !is_dir(UPLOAD_DIR)) {
    $error = 'Could not create the upload directory.';
    return null;
  }
  $filename = bin2hex(random_bytes(16)) . '.' . $ext;
  if (!move_uploaded_file($file['tmp_name'], UPLOAD_DIR . '/' . $filename)) {
    $error = 'Could not save uploaded image.';
    return null;
  }
  return 'uploads/blog/' . $filename;
}

$id = (int) ($_GET['id'] ?? $_POST['id'] ?? 0);
$edit = null;
if ($id > 0) {
  $stmt = db()->prepare('SELECT * FROM blogs WHERE id = ?');
  $stmt->execute([$id]);
  $edit = $stmt->fetch() ?: null;
}

$error = '';
$success = isset($_GET['saved']) ? 'Blog post saved successfully.' : '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $title = trim((string) ($_POST['title'] ?? ''));
  $rawSlug = trim((string) ($_POST['slug'] ?? ''));
  $slugSource = $rawSlug !== '' ? $rawSlug : $title;
  $slugSource = preg_replace('/\.(html?|php|md)$/i', '', $slugSource);
  $slug = trim(strtolower(preg_replace('/[^a-z0-9]+/i', '-', $slugSource)), '-');
  $slug = preg_replace('/-+/', '-', $slug);
  $excerpt = trim((string) ($_POST['excerpt'] ?? ''));
  $content = trim((string) ($_POST['content'] ?? ''));
  $submitAction = $_POST['submit_action'] ?? 'save';
  $status = trim((string) ($_POST['status'] ?? 'draft'));
  if ($submitAction === 'draft') $status = 'draft';
  elseif ($submitAction === 'publish' || $submitAction === 'preview') {
    if ($submitAction === 'publish') $status = 'published';
  }
  if (!in_array($status, ['draft', 'published', 'scheduled'], true)) $status = 'draft';

  $categorySlug = trim((string) ($_POST['category_slug'] ?? 'marketplace-guides'));
  $categoryName = $categories[$categorySlug] ?? 'Marketplace Guides';
  $tags = trim((string) ($_POST['tags'] ?? ''));
  $postedDate = trim((string) ($_POST['published_at'] ?? ''));
  $publishedAt = null;
  if ($postedDate !== '') {
    try {
      $publishedAt = (new DateTimeImmutable($postedDate))->format('Y-m-d H:i:s');
    } catch (Throwable $e) {
      $error = 'Enter a valid publication date and time.';
    }
  } elseif ($status === 'published') {
    $publishedAt = date('Y-m-d H:i:s');
  }

  $wordCount = str_word_count(strip_tags($content));
  $readMins = max(1, (int) ceil($wordCount / 200));
  $readTime = trim((string) ($_POST['read_time'] ?? '')) ?: ($readMins . ' min read');

  $authorName = trim((string) ($_POST['author_name'] ?? '')) ?: 'VisualNest Editorial Desk';
  $authorRole = trim((string) ($_POST['author_role'] ?? ''));
  $authorBio = trim((string) ($_POST['author_bio'] ?? ''));
  $imageAlt = trim((string) ($_POST['image_alt'] ?? ''));
  $imageCaption = trim((string) ($_POST['image_caption'] ?? ''));
  $metaTitle = trim((string) ($_POST['meta_title'] ?? ''));
  $metaKeywords = trim((string) ($_POST['meta_keywords'] ?? ''));
  $metaDescription = trim((string) ($_POST['meta_description'] ?? ''));
  $canonicalUrl = trim((string) ($_POST['canonical_url'] ?? ''));
  if (
    $slug !== '' &&
    (
      $canonicalUrl === '' ||
      str_starts_with($canonicalUrl, '/product-photography-agency/') ||
      str_starts_with($canonicalUrl, '/blog/')
    )
  ) {
    $canonicalUrl = SITE_CANONICAL_ORIGIN . '/blog/' . $slug;
  }
  $faqsJson = trim((string) ($_POST['faqs_json'] ?? '[]'));
  $schemaType = trim((string) ($_POST['schema_type'] ?? 'Recommended'));
  $schemaJson = trim((string) ($_POST['schema_json'] ?? ''));
  $consultEnabled = isset($_POST['consultation_enabled']) ? 1 : 0;
  $consultHeading = trim((string) ($_POST['consultation_heading'] ?? 'Plan your next product shoot'));
  $consultDesc = trim((string) ($_POST['consultation_description'] ?? ''));
  $consultBtn = trim((string) ($_POST['consultation_button'] ?? 'Request Free Callback'));
  $isFeatured = isset($_POST['is_featured']) ? 1 : 0;

  if (!$error && (mb_strlen($title) < 3 || mb_strlen($title) > 200 || $slug === '' || mb_strlen($slug) > 220 || $content === '')) {
    $error = 'Article Title, URL Slug, and Body Content are required.';
  }
  if (!$error) {
    $dupStmt = db()->prepare('SELECT id FROM blogs WHERE slug = ? AND id <> ? LIMIT 1');
    $dupStmt->execute([$slug, $id]);
    if ($dupStmt->fetch()) {
      $error = 'That URL Slug ("' . $slug . '") is already in use. Please choose a unique slug.';
    }
  }

  $coverImg = !$error ? upload_blog_image('cover_image', $error) : null;
  $authorImg = !$error ? upload_blog_image('author_image', $error) : null;

  if (!$error) {
    try {
      $pdo = db();
      $pdo->beginTransaction();
      if ($isFeatured === 1) {
        $pdo->exec('UPDATE blogs SET is_featured = 0 WHERE is_featured = 1');
      }
      if ($id > 0 && $edit) {
        $sql = 'UPDATE blogs SET title=?, slug=?, category_slug=?, category_name=?, tags=?, read_time=?, excerpt=?, content=?, image_alt=?, image_caption=?, status=?, is_featured=?, author_name=?, author_role=?, author_bio=?, meta_title=?, meta_keywords=?, meta_description=?, canonical_url=?, faqs_json=?, schema_type=?, schema_json=?, consultation_enabled=?, consultation_heading=?, consultation_description=?, consultation_button=?, published_at=?';
        $vals = [$title, $slug, $categorySlug, $categoryName, $tags, $readTime, $excerpt, $content, $imageAlt, $imageCaption, $status, $isFeatured, $authorName, $authorRole, $authorBio, $metaTitle, $metaKeywords, $metaDescription, $canonicalUrl, $faqsJson, $schemaType, $schemaJson, $consultEnabled, $consultHeading, $consultDesc, $consultBtn, $publishedAt];
        if ($coverImg !== null) { $sql .= ', image_path=?'; $vals[] = $coverImg; }
        if ($authorImg !== null) { $sql .= ', author_image=?'; $vals[] = $authorImg; }
        $sql .= ' WHERE id=?';
        $vals[] = $id;
        $pdo->prepare($sql)->execute($vals);
      } else {
        $stmt = $pdo->prepare('INSERT INTO blogs (title, slug, category_slug, category_name, tags, read_time, excerpt, content, image_path, image_alt, image_caption, status, is_featured, author_name, author_role, author_image, author_bio, meta_title, meta_keywords, meta_description, canonical_url, faqs_json, schema_type, schema_json, consultation_enabled, consultation_heading, consultation_description, consultation_button, published_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $stmt->execute([$title, $slug, $categorySlug, $categoryName, $tags, $readTime, $excerpt, $content, $coverImg, $imageAlt, $imageCaption, $status, $isFeatured, $authorName, $authorRole, $authorImg, $authorBio, $metaTitle, $metaKeywords, $metaDescription, $canonicalUrl, $faqsJson, $schemaType, $schemaJson, $consultEnabled, $consultHeading, $consultDesc, $consultBtn, $publishedAt]);
        $id = (int) $pdo->lastInsertId();
      }
      $pdo->commit();
      $oldSlug = (string) ($edit['slug'] ?? '');
      if ($oldSlug !== '' && $oldSlug !== $slug) {
        delete_blog_markdown_file($oldSlug);
      }
      $syncStmt = $pdo->prepare('SELECT * FROM blogs WHERE id = ? LIMIT 1');
      $syncStmt->execute([$id]);
      if ($savedBlog = $syncStmt->fetch()) {
        sync_blog_markdown_file($savedBlog);
      }
      sync_seo_files();
      if ($submitAction === 'preview') {
        header('Location: ' . BASE_PATH . '/blog/' . rawurlencode($slug) . '?preview=1');
        exit;
      }
      header('Location: blog-create.php?id=' . $id . '&saved=1');
      exit;
    } catch (PDOException $e) {
      $error = $e->getCode() === '23000' ? 'That URL Slug is already in use. Please choose a unique slug.' : 'Could not save the blog post.';
      error_log($e->getMessage());
    }
  }
}

$val = function (string $key, string $default = '') use ($edit): string {
  if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST[$key])) return (string) $_POST[$key];
  if ($edit && isset($edit[$key]) && $edit[$key] !== null) return (string) $edit[$key];
  return $default;
};

layout_start($edit ? 'Edit Blog' : 'Create Blog');
?>
<?php if ($error): ?><p class="error" style="margin-bottom:18px;"><?= e($error) ?></p><?php endif; ?>
<?php if ($success): ?><p class="success" style="margin-bottom:18px;"><?= e($success) ?> <a href="blogs.php" style="color:#fff;text-decoration:underline;margin-left:8px;">View All Blogs</a></p><?php endif; ?>

<form method="post" enctype="multipart/form-data" class="blog-editor-stack" id="blogEditorForm">
  <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
  <input type="hidden" name="id" value="<?= (int) ($edit['id'] ?? 0) ?>">
  <input type="hidden" name="faqs_json" id="faqsJsonInput" value="<?= e($val('faqs_json', '[]')) ?>">
  <input type="hidden" name="schema_type" id="schemaTypeInput" value="<?= e($val('schema_type', 'Recommended')) ?>">

  <!-- A. Article Editorial Details -->
  <section class="form-section-card">
    <div class="form-section-head">
      <h2>A. Article Editorial Details</h2>
      <span class="badge">Core Content</span>
    </div>
    <div class="form-two-col">
      <label>Article Title *
        <input type="text" name="title" id="blogTitleInput" maxlength="200" required value="<?= e($val('title')) ?>" placeholder="e.g. Studio Lighting Tips for Glass Cosmetics">
      </label>
      <label>URL Slug *
        <input type="text" name="slug" id="blogSlugInput" maxlength="220" required value="<?= e($val('slug')) ?>" placeholder="auto-generated-from-title">
      </label>
    </div>
    <label>Lead Excerpt / Summary
      <textarea name="excerpt" style="min-height:90px;" placeholder="Brief summary shown on the blog listing and hero section..."><?= e($val('excerpt')) ?></textarea>
    </label>
    <div style="margin:14px 0;">
      <span style="display:block;font-weight:600;color:var(--text-secondary);margin-bottom:7px;">Article Body Content *</span>
      <div class="rte-toolbar" role="toolbar" aria-label="Formatting toolbar">
        <button type="button" class="rte-btn" data-cmd="formatBlock" data-val="H2">H2</button>
        <button type="button" class="rte-btn" data-cmd="formatBlock" data-val="H3">H3</button>
        <button type="button" class="rte-btn" data-cmd="bold"><strong>B</strong></button>
        <button type="button" class="rte-btn" data-cmd="italic"><em>I</em></button>
        <button type="button" class="rte-btn" data-cmd="insertUnorderedList">&bull; List</button>
        <button type="button" class="rte-btn" data-cmd="insertOrderedList">1. List</button>
        <button type="button" class="rte-btn" id="rteLinkBtn">Link</button>
      </div>
      <div class="rte-editor" id="rteEditor" contenteditable="true"><?= $val('content') ?></div>
      <textarea name="content" id="contentHidden" style="display:none;"><?= e($val('content')) ?></textarea>
    </div>
  </section>

  <!-- B. Publishing & Categorization -->
  <section class="form-section-card">
    <div class="form-section-head">
      <h2>B. Publishing &amp; Categorization</h2>
      <label style="display:inline-flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
        <input type="checkbox" name="is_featured" value="1" <?= $val('is_featured', '0') === '1' ? 'checked' : '' ?>> Mark as Featured
      </label>
    </div>
    <div class="form-two-col">
      <label>Publication Status
        <select name="status" id="blogStatusSelect">
          <option value="draft" <?= $val('status', 'draft') === 'draft' ? 'selected' : '' ?>>Draft</option>
          <option value="published" <?= $val('status') === 'published' ? 'selected' : '' ?>>Published</option>
          <option value="scheduled" <?= $val('status') === 'scheduled' ? 'selected' : '' ?>>Scheduled</option>
        </select>
      </label>
      <label>Primary Category
        <select name="category_slug">
          <?php foreach ($categories as $cSlug => $cName): ?>
            <option value="<?= e($cSlug) ?>" <?= $val('category_slug', 'marketplace-guides') === $cSlug ? 'selected' : '' ?>><?= e($cName) ?></option>
          <?php endforeach; ?>
        </select>
      </label>
      <label>Tags (comma separated)
        <input type="text" name="tags" value="<?= e($val('tags')) ?>" placeholder="e.g. e-commerce, lighting, amazon">
      </label>
      <label>Publication Date
        <input type="datetime-local" name="published_at" value="<?= e($edit && !empty($edit['published_at']) ? date('Y-m-d\TH:i', strtotime($edit['published_at'])) : $val('published_at')) ?>">
      </label>
      <label>Reading Time (auto-calculated)
        <input type="text" name="read_time" id="readTimeInput" value="<?= e($val('read_time', '5 min read')) ?>">
      </label>
    </div>
  </section>

  <!-- C. Author Bylines -->
  <section class="form-section-card">
    <div class="form-section-head"><h2>C. Author Bylines</h2></div>
    <div class="form-two-col">
      <label>Author Name
        <input type="text" name="author_name" value="<?= e($val('author_name', 'VisualNest Editorial Desk')) ?>">
      </label>
      <label>Author Role / Designation
        <input type="text" name="author_role" value="<?= e($val('author_role', 'Commercial Photography Team')) ?>">
      </label>
      <label>Author Profile Image
        <input type="file" name="author_image" accept="image/jpeg,image/png,image/webp">
        <?php if (!empty($edit['author_image'])): ?>
          <small style="color:var(--text-muted);">Current: <?= e($edit['author_image']) ?></small>
        <?php endif; ?>
      </label>
    </div>
    <label>Author Bio
      <textarea name="author_bio" style="min-height:80px;" placeholder="Short author biography..."><?= e($val('author_bio')) ?></textarea>
    </label>
  </section>

  <!-- D. Hero Cover Media -->
  <section class="form-section-card">
    <div class="form-section-head"><h2>D. Hero Cover Media</h2></div>
    <div class="form-two-col">
      <label>Upload / Replace Cover Image (JPEG, PNG, WebP)
        <input type="file" name="cover_image" id="coverImageInput" accept="image/jpeg,image/png,image/webp">
      </label>
      <label>Image Alt Text
        <input type="text" name="image_alt" value="<?= e($val('image_alt')) ?>" placeholder="Describe the cover image for accessibility">
      </label>
      <label>Featured Image Caption
        <input type="text" name="image_caption" value="<?= e($val('image_caption')) ?>" placeholder="Optional caption">
      </label>
    </div>
    <div class="cover-preview-box" id="coverPreviewBox" style="<?= empty($edit['image_path']) ? 'display:none;' : '' ?>">
      <img id="coverPreviewImg" src="<?= !empty($edit['image_path']) ? e(BASE_PATH . '/' . ltrim($edit['image_path'], '/')) : '' ?>" alt="Cover preview">
    </div>
  </section>

  <!-- E. Search Engine Optimization -->
  <section class="form-section-card">
    <div class="form-section-head"><h2>E. Search Engine Optimization</h2></div>
    <div class="form-two-col">
      <label>Meta Title
        <input type="text" name="meta_title" id="metaTitleInput" value="<?= e($val('meta_title')) ?>" placeholder="SEO Page Title">
      </label>
      <label>Keywords / Tags
        <input type="text" name="meta_keywords" value="<?= e($val('meta_keywords')) ?>" placeholder="product photography, studio delhi">
      </label>
      <label>Canonical URL
        <input type="text" name="canonical_url" id="canonicalUrlInput" value="<?= e($val('canonical_url')) ?>" placeholder="https://demo.ecomshoots.in/blog/your-slug">
      </label>
    </div>
    <label>Meta Description
      <textarea name="meta_description" id="metaDescInput" style="min-height:80px;" placeholder="Compelling 150-160 character SEO description..."><?= e($val('meta_description')) ?></textarea>
    </label>
  </section>

  <!-- F. Frequently Asked Questions -->
  <section class="form-section-card">
    <div class="form-section-head">
      <h2>F. Frequently Asked Questions</h2>
      <button type="button" class="secondary" id="addFaqBtn">+ Add FAQ</button>
    </div>
    <div id="faqBuilderList"></div>
  </section>

  <!-- G. Schema Markup -->
  <section class="form-section-card">
    <div class="form-section-head">
      <h2>Schema Markup</h2>
      <span class="schema-valid-pill schema-valid-ok" id="combinedSchemaBadge">Valid Combined JSON-LD</span>
    </div>
    <div class="schema-mode-row">
      <button type="button" class="secondary" id="recommendedSchemaBtn">Recommended (Auto-Generated)</button>
      <label class="button secondary" style="margin:0;cursor:pointer;">
        Upload JSON File
        <input type="file" id="uploadJsonLdInput" accept=".json,.jsonld,application/json" style="display:none;">
      </label>
    </div>
    <div class="schema-toggle-row" id="schemaToggleRow">
      <?php foreach (['Organization', 'Breadcrumb', 'BlogPosting', 'FAQ', 'Custom'] as $sOpt): ?>
        <button type="button" class="schema-toggle-btn" data-schema-toggle="<?= $sOpt ?>"><?= $sOpt ?></button>
      <?php endforeach; ?>
    </div>
    <input type="hidden" name="schema_json" id="schemaJsonEditor" value="<?= e($val('schema_json')) ?>">
    <div id="selectedSchemasList"></div>
    <div class="schema-combined-box">
      <div class="schema-card-head">
        <strong>Generated Schema JSON-LD (@graph)</strong>
        <button type="button" class="secondary" id="copyCombinedSchemaBtn" style="padding:6px 12px;font-size:12.5px;">Copy Combined JSON</button>
      </div>
      <textarea id="combinedSchemaPreview" readonly style="min-height:170px;font-family:monospace;font-size:12.5px;"></textarea>
    </div>
    <p id="schemaStatusMsg" style="margin:8px 0 0;font-size:13px;color:var(--text-muted);"></p>
  </section>

  <!-- H. Sidebar Consultation Form -->
  <section class="form-section-card">
    <div class="form-section-head">
      <h2>H. Sidebar Consultation Form</h2>
      <label style="display:inline-flex;align-items:center;gap:8px;margin:0;cursor:pointer;">
        <input type="checkbox" name="consultation_enabled" value="1" <?= $val('consultation_enabled', '1') === '1' ? 'checked' : '' ?>> Enable Consultation Form
      </label>
    </div>
    <div class="form-two-col">
      <label>Consultation Heading
        <input type="text" name="consultation_heading" value="<?= e($val('consultation_heading', 'Plan your next product shoot')) ?>">
      </label>
      <label>Button Label
        <input type="text" name="consultation_button" value="<?= e($val('consultation_button', 'Request Free Callback')) ?>">
      </label>
    </div>
    <label>Consultation Description
      <textarea name="consultation_description" style="min-height:70px;"><?= e($val('consultation_description', 'Share a few details and our studio team will follow up to discuss the right next step.')) ?></textarea>
    </label>
  </section>

  <!-- I. Final Actions -->
  <section class="form-section-card final-actions-bar">
    <a class="button secondary" href="blogs.php">&larr; Back to All Blogs</a>
    <div class="toolbar" style="margin:0;">
      <button type="button" id="previewArticleBtn" class="secondary">Preview Individual Article</button>
      <button type="submit" name="submit_action" value="draft" class="secondary">Save as Draft</button>
      <button type="submit" name="submit_action" value="publish">Publish Article Now</button>
    </div>
  </section>
</form>

<section id="inAdminPreviewPanel" style="display:none;">
  <div class="panel" style="margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
    <button type="button" class="button secondary" id="backToEditorBtn">&larr; Back to Editor</button>
    <span class="badge">Unsaved Live Preview (Not Saved or Published)</span>
  </div>
  <div class="panel" style="padding:0;overflow:hidden;">
    <iframe id="inAdminPreviewFrame" name="inAdminPreviewFrame" title="Unsaved Blog Preview" style="width:100%;min-height:82vh;border:0;display:block;background:#070b14;"></iframe>
  </div>
</section>

<script>
(function () {
  var titleIn = document.getElementById('blogTitleInput');
  var slugIn = document.getElementById('blogSlugInput');
  var canonIn = document.getElementById('canonicalUrlInput');
  var CANON_ORIGIN = 'https://demo.ecomshoots.in';
  var slugTouched = slugIn && slugIn.value.trim() !== '';
  var canonTouched = canonIn && canonIn.value.trim() !== '';

  function normalizeSlug(str) {
    return (str || '')
      .trim()
      .replace(/\.(html?|php|md)$/i, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function syncCanonicalFromSlug(s) {
    if (canonIn && !canonTouched) {
      canonIn.value = s ? (CANON_ORIGIN + '/blog/' + s) : '';
    }
  }

  if (canonIn) {
    canonIn.addEventListener('input', function () {
      canonTouched = canonIn.value.trim() !== '';
    });
  }
  if (slugIn) {
    slugIn.addEventListener('input', function () {
      slugTouched = slugIn.value.trim() !== '';
      syncCanonicalFromSlug(normalizeSlug(slugIn.value));
    });
    slugIn.addEventListener('blur', function () {
      var clean = normalizeSlug(slugIn.value);
      if (clean !== slugIn.value) slugIn.value = clean;
      syncCanonicalFromSlug(clean);
    });
  }
  if (titleIn && slugIn) {
    titleIn.addEventListener('input', function () {
      if (!slugTouched) {
        var s = normalizeSlug(titleIn.value);
        slugIn.value = s;
        syncCanonicalFromSlug(s);
      }
    });
  }

  // Rich Text Editor
  var rte = document.getElementById('rteEditor');
  var hiddenContent = document.getElementById('contentHidden');
  var readTimeIn = document.getElementById('readTimeInput');
  document.querySelectorAll('.rte-btn[data-cmd]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      rte.focus();
      document.execCommand(btn.dataset.cmd, false, btn.dataset.val || null);
      syncRte();
    });
  });
  var linkBtn = document.getElementById('rteLinkBtn');
  if (linkBtn) {
    linkBtn.addEventListener('click', function () {
      var u = prompt('Enter URL:');
      if (u) { rte.focus(); document.execCommand('createLink', false, u); syncRte(); }
    });
  }
  function syncRte() {
    if (!rte || !hiddenContent) return;
    hiddenContent.value = rte.innerHTML.trim();
    var words = (rte.innerText || '').trim().split(/\s+/).filter(Boolean).length;
    if (readTimeIn) readTimeIn.value = Math.max(1, Math.ceil(words / 200)) + ' min read';
  }
  if (rte) rte.addEventListener('input', syncRte);
  document.getElementById('blogEditorForm').addEventListener('submit', syncRte);

  // Cover preview
  var coverInput = document.getElementById('coverImageInput');
  var coverBox = document.getElementById('coverPreviewBox');
  var coverImg = document.getElementById('coverPreviewImg');
  var coverDataUrl = '';
  if (coverInput) {
    coverInput.addEventListener('change', function () {
      var f = coverInput.files && coverInput.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        coverDataUrl = ev.target.result;
        coverImg.src = coverDataUrl;
        coverBox.style.display = 'block';
      };
      reader.readAsDataURL(f);
    });
  }

  // In-Admin Unsaved Article Preview (preserves all unsaved editor state)
  var previewBtn = document.getElementById('previewArticleBtn');
  var backBtn = document.getElementById('backToEditorBtn');
  var editorForm = document.getElementById('blogEditorForm');
  var previewPanel = document.getElementById('inAdminPreviewPanel');
  var previewFrame = document.getElementById('inAdminPreviewFrame');

  if (previewBtn && editorForm && previewPanel && previewFrame) {
    previewBtn.addEventListener('click', function () {
      syncRte();
      var formData = new FormData(editorForm);
      formData.delete('cover_image');
      formData.delete('author_image');
      if (coverDataUrl) formData.set('cover_data_url', coverDataUrl);

      fetch('blog-preview.php?embed=1', { method: 'POST', body: formData })
        .then(function (r) { return r.text(); })
        .then(function (html) {
          previewFrame.srcdoc = html;
          editorForm.style.display = 'none';
          previewPanel.style.display = 'block';
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
  }
  if (backBtn && editorForm && previewPanel) {
    backBtn.addEventListener('click', function () {
      previewPanel.style.display = 'none';
      editorForm.style.display = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // FAQs Builder
  var faqsInput = document.getElementById('faqsJsonInput');
  var faqList = document.getElementById('faqBuilderList');
  var faqs = [];
  try { faqs = JSON.parse(faqsInput.value || '[]') || []; } catch (e) { faqs = []; }

  function renderFaqs() {
    faqsInput.value = JSON.stringify(faqs);
    if (!faqs.length) {
      faqList.innerHTML = '<p style="color:var(--text-muted);margin:0;">No FAQs added yet. Click "+ Add FAQ" to add one.</p>';
      return;
    }
    faqList.innerHTML = faqs.map(function (f, i) {
      return '<div class="faq-builder-item">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong>FAQ #' + (i + 1) + '</strong>' +
        '<button type="button" class="danger" data-del-faq="' + i + '" style="padding:5px 10px;font-size:12px;">Delete</button></div>' +
        '<input type="text" data-faq-q="' + i + '" value="' + (f.question || '').replace(/"/g, '&quot;') + '" placeholder="Question" style="width:100%;margin-bottom:8px;">' +
        '<textarea data-faq-a="' + i + '" placeholder="Answer" style="min-height:70px;">' + (f.answer || '').replace(/</g, '&lt;') + '</textarea>' +
        '</div>';
    }).join('');
  }
  renderFaqs();

  document.getElementById('addFaqBtn').addEventListener('click', function () {
    faqs.push({ question: '', answer: '' });
    renderFaqs();
  });
  faqList.addEventListener('input', function (e) {
    if (e.target.dataset.faqQ !== undefined) faqs[+e.target.dataset.faqQ].question = e.target.value;
    if (e.target.dataset.faqA !== undefined) faqs[+e.target.dataset.faqA].answer = e.target.value;
    faqsInput.value = JSON.stringify(faqs);
  });
  faqList.addEventListener('click', function (e) {
    if (e.target.dataset.delFaq !== undefined) {
      faqs.splice(+e.target.dataset.delFaq, 1);
      renderFaqs();
    }
  });

  // Schema Markup Generator & Controls (Organization, Breadcrumb, BlogPosting, FAQ, Custom)
  var schemaEditor = document.getElementById('schemaJsonEditor');
  var schemaTypeIn = document.getElementById('schemaTypeInput');
  var toggleRow = document.getElementById('schemaToggleRow');
  var schemasListEl = document.getElementById('selectedSchemasList');
  var combinedPreview = document.getElementById('combinedSchemaPreview');
  var combinedBadge = document.getElementById('combinedSchemaBadge');
  var schemaMsg = document.getElementById('schemaStatusMsg');
  var SCHEMA_ORDER = ['Organization', 'Breadcrumb', 'BlogPosting', 'FAQ', 'Custom'];

  function buildSchemaForType(type) {
    var t = titleIn ? titleIn.value.trim() : '';
    var s = slugIn ? slugIn.value.trim() : '';
    var base = CANON_ORIGIN + '/';
    var articleUrl = base + 'blog/' + (s || 'article');
    var desc = (document.getElementById('metaDescInput') && document.getElementById('metaDescInput').value.trim()) || '';
    var authorName = (document.querySelector('input[name="author_name"]') && document.querySelector('input[name="author_name"]').value.trim()) || 'VisualNest Editorial Desk';

    if (type === 'Organization') {
      return JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Ecomshoot', url: base, logo: base + 'assets/images/ecomshoot-logo.svg' }, null, 2);
    }
    if (type === 'Breadcrumb') {
      return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: base },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: base + 'blog' },
          { '@type': 'ListItem', position: 3, name: t || 'Blog Article', item: articleUrl }
        ]
      }, null, 2);
    }
    if (type === 'BlogPosting') {
      return JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: t || 'Blog Article', description: desc, url: articleUrl, author: { '@type': 'Person', name: authorName } }, null, 2);
    }
    if (type === 'FAQ') {
      return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.filter(function (f) { return f.question && f.answer; }).map(function (f) {
          return { '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } };
        })
      }, null, 2);
    }
    return JSON.stringify({ '@context': 'https://schema.org', '@type': 'Thing', name: t || 'Custom Schema' }, null, 2);
  }

  var selectedSchemas = [];
  (function initSchemas() {
    var raw = (schemaEditor && schemaEditor.value || '').trim();
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length && parsed[0] && parsed[0].type && parsed[0].json !== undefined) {
          selectedSchemas = parsed.map(function (it) {
            var normType = it.type === 'BreadcrumbList' ? 'Breadcrumb' : (it.type === 'FAQPage' ? 'FAQ' : (it.type === 'Custom Schema' ? 'Custom' : it.type));
            return { type: normType, json: it.json, collapsed: Boolean(it.collapsed), dirty: true };
          });
          return;
        }
        selectedSchemas = [{ type: 'Custom', json: raw, collapsed: false, dirty: true }];
        return;
      } catch (e) {
        selectedSchemas = [{ type: 'Custom', json: raw, collapsed: false, dirty: true }];
        return;
      }
    }
    selectedSchemas = [];
  })();

  function isValidJson(str) {
    try { JSON.parse(str); return true; } catch (e) { return false; }
  }

  function updateCombinedAndSync() {
    if (schemaEditor) schemaEditor.value = JSON.stringify(selectedSchemas);
    if (schemaTypeIn) schemaTypeIn.value = selectedSchemas.map(function (s) { return s.type; }).join(',') || 'None';
    var graph = [];
    var allValid = true;
    selectedSchemas.forEach(function (item) {
      try {
        var obj = JSON.parse(item.json);
        if (obj && typeof obj === 'object') {
          var copy = Object.assign({}, obj);
          delete copy['@context'];
          graph.push(copy);
        }
      } catch (e) {
        allValid = false;
      }
    });
    if (combinedPreview) {
      combinedPreview.value = graph.length ? JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2) : '';
    }
    if (combinedBadge) {
      combinedBadge.textContent = allValid ? 'Valid Combined JSON-LD' : 'Invalid JSON-LD Detected';
      combinedBadge.className = 'schema-valid-pill ' + (allValid ? 'schema-valid-ok' : 'schema-valid-err');
    }
  }

  function renderSchemas() {
    selectedSchemas.sort(function (a, b) { return SCHEMA_ORDER.indexOf(a.type) - SCHEMA_ORDER.indexOf(b.type); });
    if (toggleRow) {
      var activeTypes = selectedSchemas.map(function (s) { return s.type; });
      toggleRow.querySelectorAll('.schema-toggle-btn').forEach(function (btn) {
        btn.classList.toggle('active', activeTypes.indexOf(btn.dataset.schemaToggle) !== -1);
      });
    }
    updateCombinedAndSync();
    if (!schemasListEl) return;
    if (!selectedSchemas.length) {
      schemasListEl.innerHTML = '<p style="color:var(--text-muted);margin:0;">No schema selected. Click one or more schema buttons above to add editors.</p>';
      return;
    }
    schemasListEl.innerHTML = selectedSchemas.map(function (item, i) {
      var valid = isValidJson(item.json);
      return '<div class="schema-card-item" data-schema-idx="' + i + '">' +
        '<div class="schema-card-head">' +
        '<div class="schema-card-title"><span>' + item.type + ' Schema</span>' +
        '<span class="schema-valid-pill ' + (valid ? 'schema-valid-ok' : 'schema-valid-err') + '">' + (valid ? 'Valid JSON-LD' : 'Invalid JSON') + '</span></div>' +
        '<div class="toolbar" style="margin:0;">' +
        '<button type="button" class="secondary" data-sch-validate="' + i + '" style="padding:5px 10px;font-size:12px;">Validate</button>' +
        '<button type="button" class="secondary" data-sch-copy="' + i + '" style="padding:5px 10px;font-size:12px;">Copy JSON</button>' +
        '<button type="button" class="secondary" data-sch-reset="' + i + '" style="padding:5px 10px;font-size:12px;">Reset</button>' +
        '<button type="button" class="secondary" data-sch-collapse="' + i + '" style="padding:5px 10px;font-size:12px;">' + (item.collapsed ? 'Expand' : 'Collapse') + '</button>' +
        '</div></div>' +
        '<div style="' + (item.collapsed ? 'display:none;' : '') + '">' +
        '<textarea data-sch-json="' + i + '" style="min-height:170px;font-family:monospace;font-size:13px;">' + (item.json || '').replace(/</g, '&lt;') + '</textarea>' +
        '</div></div>';
    }).join('');
  }
  renderSchemas();

  if (toggleRow) {
    toggleRow.addEventListener('click', function (e) {
      var btn = e.target.closest('.schema-toggle-btn');
      if (!btn) return;
      var type = btn.dataset.schemaToggle;
      var existingIdx = selectedSchemas.findIndex(function (s) { return s.type === type; });
      if (existingIdx !== -1) {
        selectedSchemas.splice(existingIdx, 1);
      } else {
        selectedSchemas.push({ type: type, json: buildSchemaForType(type), collapsed: false, dirty: false });
      }
      renderSchemas();
    });
  }

  var recBtn = document.getElementById('recommendedSchemaBtn');
  if (recBtn) {
    recBtn.addEventListener('click', function () {
      ['Organization', 'Breadcrumb', 'BlogPosting', 'FAQ'].forEach(function (type) {
        if (!selectedSchemas.some(function (s) { return s.type === type; })) {
          selectedSchemas.push({ type: type, json: buildSchemaForType(type), collapsed: false, dirty: false });
        }
      });
      renderSchemas();
    });
  }

  var uploadJsonInput = document.getElementById('uploadJsonLdInput');
  if (uploadJsonInput) {
    uploadJsonInput.addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function (ev) {
        var idx = selectedSchemas.findIndex(function (s) { return s.type === 'Custom'; });
        if (idx !== -1) {
          selectedSchemas[idx].json = ev.target.result;
          selectedSchemas[idx].dirty = true;
        } else {
          selectedSchemas.push({ type: 'Custom', json: ev.target.result, collapsed: false, dirty: true });
        }
        renderSchemas();
      };
      r.readAsText(f);
    });
  }

  if (schemasListEl) {
    schemasListEl.addEventListener('input', function (e) {
      if (e.target.dataset.schJson !== undefined) {
        var idx = +e.target.dataset.schJson;
        selectedSchemas[idx].json = e.target.value;
        selectedSchemas[idx].dirty = true;
        updateCombinedAndSync();
      }
    });
    schemasListEl.addEventListener('click', function (e) {
      var idx;
      if (e.target.dataset.schValidate !== undefined) {
        idx = +e.target.dataset.schValidate;
        renderSchemas();
        schemaMsg.textContent = isValidJson(selectedSchemas[idx].json) ? selectedSchemas[idx].type + ': Valid JSON-LD.' : selectedSchemas[idx].type + ': Invalid JSON.';
      } else if (e.target.dataset.schCopy !== undefined) {
        idx = +e.target.dataset.schCopy;
        navigator.clipboard && navigator.clipboard.writeText(selectedSchemas[idx].json);
        schemaMsg.textContent = selectedSchemas[idx].type + ' JSON copied.';
      } else if (e.target.dataset.schReset !== undefined) {
        idx = +e.target.dataset.schReset;
        selectedSchemas[idx].json = buildSchemaForType(selectedSchemas[idx].type);
        selectedSchemas[idx].dirty = false;
        renderSchemas();
        schemaMsg.textContent = selectedSchemas[idx].type + ' reset to auto-generated values.';
      } else if (e.target.dataset.schCollapse !== undefined) {
        idx = +e.target.dataset.schCollapse;
        selectedSchemas[idx].collapsed = !selectedSchemas[idx].collapsed;
        renderSchemas();
      }
    });
  }

  var copyCombinedBtn = document.getElementById('copyCombinedSchemaBtn');
  if (copyCombinedBtn && combinedPreview) {
    copyCombinedBtn.addEventListener('click', function () {
      navigator.clipboard && navigator.clipboard.writeText(combinedPreview.value);
      schemaMsg.textContent = 'Combined @graph JSON-LD copied.';
    });
  }

  [titleIn, slugIn, document.getElementById('metaDescInput'), document.querySelector('input[name="author_name"]')].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', function () {
      var changed = false;
      selectedSchemas.forEach(function (s) {
        if (!s.dirty && s.type !== 'Custom') {
          s.json = buildSchemaForType(s.type);
          changed = true;
        }
      });
      if (changed) renderSchemas();
    });
  });
})();
</script>
<?php layout_end(); ?>
