<?php
require 'config.php';
require 'includes/header.php';
?>
<h2>Projects</h2>
<?php
$stmt = $pdo->query('SELECT * FROM projects ORDER BY created_at DESC');
$rows = $stmt->fetchAll();
if($rows){
  foreach($rows as $r){
    echo '<div class="card"><h3>'.htmlspecialchars($r['title']).'</h3>';
    if($r['image']) echo '<img src="uploads/'.htmlspecialchars($r['image']).'" style="max-width:300px;display:block;margin-bottom:6px;">';
    echo '<p>'.nl2br(htmlspecialchars($r['description'])).'</p></div>';
  }
} else {
  echo '<p>No projects yet.</p>';
}
?>
<?php require 'includes/footer.php'; ?>