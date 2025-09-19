<?php
require 'config.php';
require 'includes/header.php';
?>
<h2>Blogs</h2>
<?php
$stmt = $pdo->query('SELECT * FROM blogs ORDER BY created_at DESC');
$rows = $stmt->fetchAll();
if($rows){
  foreach($rows as $r){
    echo '<div class="card"><h3><a href="blog_single.php?id='.$r['id'].'">'.htmlspecialchars($r['title']).'</a></h3>';
    if($r['image']) echo '<img src="uploads/'.htmlspecialchars($r['image']).'" style="max-width:300px;display:block;margin-bottom:6px;">';
    echo '<p>'.nl2br(htmlspecialchars(substr($r['content'],0,300))).'...</p></div>';
  }
} else {
  echo '<p>No blogs yet.</p>';
}
?>
<?php require 'includes/footer.php'; ?>