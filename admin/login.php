<?php
require_once __DIR__ . '/common.php';
if (!empty($_SESSION['admin_id'])) {
  header('Location: dashboard.php');
  exit;
}
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $s = db()->prepare('SELECT * FROM admin_users WHERE username=?');
  $s->execute([trim($_POST['username'] ?? '')]);
  $a = $s->fetch();
  if ($a && password_verify($_POST['password'] ?? '', $a['password_hash'])) {
    session_regenerate_id(true);
    $_SESSION['admin_id'] = $a['id'];
    $_SESSION['admin_username'] = $a['username'];
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
    header('Location: dashboard.php');
    exit;
  }
  usleep(300000);
  $error = 'Incorrect username or password.';
}
?><!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Admin Sign In · VisualNest Studio</title>
  <link rel="icon" type="image/svg+xml" href="<?= BASE_PATH ?>/assets/images/visualnest-mark.svg">
  <link rel="stylesheet" href="admin.css">
</head>
<body>
  <main class="login-shell">
    <div class="panel login-card">
      <div class="login-brand">
        <img src="<?= BASE_PATH ?>/assets/images/visualnest-mark.svg" width="32" height="32" alt="">
        <div>
          <p class="muted" style="margin:0;">VISUALNEST STUDIO</p>
          <strong style="font-size:15px;">Admin Portal</strong>
        </div>
      </div>
      <h1 style="margin-bottom:16px;">Sign in</h1>
      <?php if (isset($_GET['created'])) echo '<p class="success">Admin account created. Sign in to continue.</p>'; ?>
      <?php if ($error) echo '<p class="error">' . e($error) . '</p>'; ?>
      <form method="post">
        <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
        <label>Username<input name="username" required autocomplete="username"></label>
        <label>Password<input type="password" name="password" required autocomplete="current-password"></label>
        <button style="width:100%;margin-top:8px;">Sign in</button>
      </form>
      <?php if ((int) db()->query('SELECT COUNT(*) FROM admin_users')->fetchColumn() === 0): ?>
        <p style="margin-top:14px;"><a href="setup.php" style="color:var(--accent-hover);">Create the first admin account</a></p>
      <?php endif; ?>
    </div>
  </main>
</body>
</html>
