<?php
require_once __DIR__ . '/common.php';
require_admin();

$statuses = ['new', 'contacted', 'in_progress', 'completed', 'qualified', 'converted', 'closed'];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $id = (int) ($_POST['id'] ?? 0);
  $status = $_POST['status'] ?? '';
  if (in_array($status, $statuses, true)) {
    $s = db()->prepare('UPDATE leads SET status=? WHERE id=?');
    $s->execute([$status, $id]);
  }
  if (($_POST['action'] ?? '') === 'delete') {
    $s = db()->prepare('DELETE FROM leads WHERE id=?');
    $s->execute([$id]);
  }
  header('Location: leads.php');
  exit;
}

$q = trim($_GET['q'] ?? '');
$status = $_GET['status'] ?? '';
$where = [];
$args = [];
if ($q !== '') {
  $where[] = '(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR company_name LIKE ? OR project_details LIKE ?)';
  foreach (array_fill(0, 5, '%' . $q . '%') as $x) {
    $args[] = $x;
  }
}
if (in_array($status, $statuses, true)) {
  $where[] = 'status=?';
  $args[] = $status;
}

$s = db()->prepare('SELECT * FROM leads' . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY submitted_at DESC LIMIT 250');
$s->execute($args);
$rows = $s->fetchAll();

layout_start('Lead Management');
?>
<section class="panel">
  <form class="toolbar" method="get">
    <input type="search" name="q" value="<?= e($q) ?>" placeholder="Search name, phone, email, brand...">
    <select name="status">
      <option value="">All statuses</option>
      <?php foreach ($statuses as $v): ?>
        <option value="<?= $v ?>" <?= $status === $v ? 'selected' : '' ?>><?= ucfirst(str_replace('_', ' ', $v)) ?></option>
      <?php endforeach; ?>
    </select>
    <button>Filter</button>
    <a class="button secondary" href="leads.php">Reset</a>
  </form>

  <table>
    <thead>
      <tr>
        <th>Full Name</th>
        <th>Phone</th>
        <th>Email</th>
        <th>Brand Name</th>
        <th>Message</th>
        <th>Submission Date</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <?php foreach ($rows as $r):
        $msg = $r['project_details'] ?: ($r['photography_service'] ?: '—');
        $dateFormatted = date('M j, Y g:i a', strtotime($r['submitted_at']));
      ?>
        <tr>
          <td><strong><?= e($r['full_name']) ?></strong></td>
          <td><?= e($r['phone']) ?></td>
          <td><?= e($r['email']) ?></td>
          <td><?= e($r['company_name'] ?: '—') ?></td>
          <td class="detail"><?= e($msg) ?></td>
          <td><?= e($dateFormatted) ?></td>
          <td>
            <form method="post" class="inline">
              <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
              <input type="hidden" name="id" value="<?= $r['id'] ?>">
              <select name="status">
                <?php foreach ($statuses as $v): ?>
                  <option <?= $r['status'] === $v ? 'selected' : '' ?> value="<?= $v ?>"><?= ucfirst(str_replace('_', ' ', $v)) ?></option>
                <?php endforeach; ?>
              </select>
              <button>Save</button>
            </form>
          </td>
          <td class="actions">
            <button type="button" class="secondary view-lead-btn"
              data-name="<?= e($r['full_name']) ?>"
              data-phone="<?= e($r['phone']) ?>"
              data-email="<?= e($r['email']) ?>"
              data-brand="<?= e($r['company_name'] ?: '—') ?>"
              data-message="<?= e($msg) ?>"
              data-date="<?= e($dateFormatted) ?>">View</button>
            <form method="post" onsubmit="return confirm('Delete this lead?')">
              <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
              <input type="hidden" name="id" value="<?= $r['id'] ?>">
              <input type="hidden" name="action" value="delete">
              <input type="hidden" name="status" value="<?= e($r['status']) ?>">
              <button class="danger">Delete</button>
            </form>
          </td>
        </tr>
      <?php endforeach; ?>
      <?php if (!$rows): ?>
        <tr><td colspan="8" class="empty">No leads found matching your criteria.</td></tr>
      <?php endif; ?>
    </tbody>
  </table>
  <p class="muted" style="margin-top:14px;">Showing up to 250 newest leads.</p>
</section>

<div class="modal-backdrop" id="leadModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="leadModalTitle">
  <div class="modal-card">
    <div class="modal-head">
      <div>
        <p class="muted" style="margin:0;">LEAD DETAILS</p>
        <h2 id="leadModalTitle" style="margin:2px 0 0;">Lead Information</h2>
      </div>
      <button type="button" class="secondary" id="closeLeadModal">Close</button>
    </div>
    <div class="modal-grid">
      <div class="modal-field"><span>Full Name</span><p id="mName"></p></div>
      <div class="modal-field"><span>Phone</span><p id="mPhone"></p></div>
      <div class="modal-field"><span>Email</span><p id="mEmail"></p></div>
      <div class="modal-field"><span>Brand Name</span><p id="mBrand"></p></div>
      <div class="modal-field" style="grid-column:1/-1;"><span>Submission Date</span><p id="mDate"></p></div>
      <div class="modal-field" style="grid-column:1/-1;"><span>Message / Project Details</span><p id="mMessage" style="white-space:pre-wrap;"></p></div>
    </div>
  </div>
</div>

<script>
(function () {
  var modal = document.getElementById('leadModal');
  var closeBtn = document.getElementById('closeLeadModal');
  if (!modal) return;
  document.querySelectorAll('.view-lead-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('mName').textContent = btn.dataset.name || '—';
      document.getElementById('mPhone').textContent = btn.dataset.phone || '—';
      document.getElementById('mEmail').textContent = btn.dataset.email || '—';
      document.getElementById('mBrand').textContent = btn.dataset.brand || '—';
      document.getElementById('mDate').textContent = btn.dataset.date || '—';
      document.getElementById('mMessage').textContent = btn.dataset.message || '—';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
})();
</script>
<?php layout_end(); ?>
