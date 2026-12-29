<?php
require_once __DIR__ . '/common.php';
require_admin();
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_check();
    $id = (int)($_POST['id'] ?? 0);
    $action = $_POST['action'] ?? 'save';
    if ($action === 'delete') {
        $stmt = db()->prepare('SELECT image_path FROM blogs WHERE id=?');
        $stmt->execute([$id]);
        $image = $stmt->fetchColumn();
        $stmt = db()->prepare('DELETE FROM blogs WHERE id=?');
        $stmt->execute([$id]);
        if (is_string($image) && str_starts_with($image, 'uploads/blog/') && is_file(__DIR__ . '/../' . $image)) unlink(__DIR__ . '/../' . $image);
        header('Location: blogs.php'); exit;
    }

    $title = trim((string)($_POST['title'] ?? ''));
    $slug = trim(strtolower(preg_replace('/[^a-z0-9]+/i', '-', (string)($_POST['slug'] ?? ''))), '-');
    $excerpt = trim((string)($_POST['excerpt'] ?? ''));
    $content = trim((string)($_POST['content'] ?? ''));
    $status = ($_POST['status'] ?? 'draft') === 'published' ? 'published' : 'draft';
    $postedDate = trim((string)($_POST['published_at'] ?? ''));
    $publishedAt = null;
    if ($status === 'published') {
        try { $publishedAt = $postedDate !== '' ? (new DateTimeImmutable($postedDate))->format('Y-m-d H:i:s') : date('Y-m-d H:i:s'); }
        catch (Throwable $e) { $error = 'Enter a valid publication date and time.'; }
    }
    if (!$error && (mb_strlen($title) < 3 || mb_strlen($title) > 200 || $slug === '' || mb_strlen($slug) > 220 || $content === '' || mb_strlen($excerpt) > 5000 || mb_strlen($content) > 500000)) {
        $error = 'Title, valid slug and content are required. Excerpt and content must be within the allowed lengths.';
    }

    $image = null;
    if (!$error && isset($_FILES['image']) && $_FILES['image']['error'] !== UPLOAD_ERR_NO_FILE) {
        $file = $_FILES['image'];
        if ($file['error'] !== UPLOAD_ERR_OK || $file['size'] > 5 * 1024 * 1024) $error = 'Image upload failed or exceeds the 5 MB limit.';
        else {
            $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
            $extension = ['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'][$mime] ?? null;
            if (!$extension || !@getimagesize($file['tmp_name'])) $error = 'Upload a valid JPEG, PNG or WebP image.';
            else {
                if (!is_dir(UPLOAD_DIR) && !mkdir(UPLOAD_DIR, 0755, true) && !is_dir(UPLOAD_DIR)) $error = 'Could not create the blog image folder.';
                else {
                    $filename = bin2hex(random_bytes(16)) . '.' . $extension;
                    if (!move_uploaded_file($file['tmp_name'], UPLOAD_DIR . '/' . $filename)) $error = 'Could not save the uploaded image.';
                    else $image = 'uploads/blog/' . $filename;
                }
            }
        }
    }

    if (!$error) {
        try {
            if ($id) {
                $sql = 'UPDATE blogs SET title=?,slug=?,excerpt=?,content=?,status=?,published_at=?';
                $values = [$title,$slug,$excerpt,$content,$status,$publishedAt];
                if ($image !== null) { $sql .= ',image_path=?'; $values[] = $image; }
                $sql .= ' WHERE id=?'; $values[] = $id;
                $stmt = db()->prepare($sql); $stmt->execute($values);
            } else {
                $stmt = db()->prepare('INSERT INTO blogs(title,slug,excerpt,content,image_path,status,published_at) VALUES(?,?,?,?,?,?,?)');
                $stmt->execute([$title,$slug,$excerpt,$content,$image,$status,$publishedAt]);
            }
            header('Location: blogs.php'); exit;
        } catch (PDOException $e) {
            $error = $e->getCode() === '23000' ? 'That slug is already in use. Choose a unique slug.' : 'The post could not be saved.';
            error_log($e->getMessage());
        }
    }
}

$edit = null;
if (isset($_GET['edit'])) { $stmt=db()->prepare('SELECT * FROM blogs WHERE id=?'); $stmt->execute([(int)$_GET['edit']]); $edit=$stmt->fetch() ?: null; }
$rows = db()->query('SELECT id,title,slug,status,created_at,published_at FROM blogs ORDER BY updated_at DESC')->fetchAll();
layout_start('Blog posts');
?>
<div class="grid"><section class="panel"><h2><?=$edit?'Edit post':'New post'?></h2>
<?php if($error) echo '<p class="error">'.e($error).'</p>'; ?>
<form method="post" enctype="multipart/form-data"><input type="hidden" name="csrf" value="<?=e(csrf_token())?>"><input type="hidden" name="id" value="<?=e($edit['id']??'')?>">
<label>Title<input name="title" maxlength="200" required value="<?=e($edit['title']??$_POST['title']??'')?>"></label>
<label>Slug<input name="slug" maxlength="220" required value="<?=e($edit['slug']??$_POST['slug']??'')?>"></label>
<label>Description / excerpt<textarea name="excerpt" maxlength="5000" style="min-height:80px"><?=e($edit['excerpt']??$_POST['excerpt']??'')?></textarea></label>
<label>Content<textarea name="content" required maxlength="500000"><?=e($edit['content']??$_POST['content']??'')?></textarea></label>
<label>Publication date and time<input type="datetime-local" name="published_at" value="<?=e(isset($edit['published_at'])&&$edit['published_at']?date('Y-m-d\TH:i',strtotime($edit['published_at'])):($_POST['published_at']??''))?>"></label>
<label>Cover image (JPEG, PNG or WebP; max 5 MB)<input type="file" name="image" accept="image/jpeg,image/png,image/webp"></label>
<?php if(!empty($edit['image_path'])) echo '<p>Current image: <a target="_blank" rel="noopener" href="'.e(BASE_PATH.'/'.ltrim($edit['image_path'],'/')).'">View</a></p>'; ?>
<label>Status<select name="status"><option value="draft" <?=($edit['status']??$_POST['status']??'draft')==='draft'?'selected':''?>>Draft</option><option value="published" <?=($edit['status']??$_POST['status']??'')==='published'?'selected':''?>>Published</option></select></label>
<button>Save post</button><?php if($edit) echo ' <a class="button secondary" href="blogs.php">Cancel</a>'; ?></form></section>
<section class="panel"><h2>All posts</h2><table><thead><tr><th>Title</th><th>Status</th><th>Publication date</th><th>Actions</th></tr></thead><tbody>
<?php foreach($rows as $row): ?><tr><td><?=e($row['title'])?><br><small><?=e($row['slug'])?></small></td><td><?=e(ucfirst($row['status']))?></td><td><?=e($row['published_at']??'—')?></td><td class="actions"><a class="button secondary" href="?edit=<?=$row['id']?>">Edit</a> <form method="post" onsubmit="return confirm('Delete this post?')"><input type="hidden" name="csrf" value="<?=e(csrf_token())?>"><input type="hidden" name="id" value="<?=$row['id']?>"><input type="hidden" name="action" value="delete"><button class="danger">Delete</button></form></td></tr><?php endforeach; if(!$rows) echo '<tr><td colspan="4" class="empty">No blog posts yet.</td></tr>'; ?>
</tbody></table></section></div><?php layout_end();
