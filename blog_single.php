<?php
require 'config.php';
require 'includes/header.php';
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$stmt = $pdo->prepare('SELECT * FROM blogs WHERE id = ?');
$stmt->execute([$id]);
$b = $stmt->fetch();
if(!$b){ echo '<p>Blog not found.</p>'; require 'includes/footer.php'; exit; }
?>
<article>
  <h2><?php echo htmlspecialchars($b['title']); ?></h2>
  <?php if($b['image']) echo '<img src="uploads/'.htmlspecialchars($b['image']).'" style="max-width:400px;display:block;margin-bottom:6px;">'; ?>
  <div><?php echo nl2br(htmlspecialchars($b['content'])); ?></div>
  <p><small>Posted on <?php echo $b['created_at']; ?></small></p>
</article>
<?php require 'includes/footer.php'; ?>