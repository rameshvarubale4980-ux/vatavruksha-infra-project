<?php
require 'config.php';
require 'includes/header.php';
?>
<h2>Welcome</h2>
<p>This is the updated Vatavruksha project. Browse latest projects and blogs below.</p>

<section>
  <h3>Latest Projects</h3>
  <?php
  $stmt = $pdo->query('SELECT * FROM projects ORDER BY created_at DESC LIMIT 3');
  $projects = $stmt->fetchAll();
  if($projects){
    foreach($projects as $p){
      echo '<div class="card"><h4>'.htmlspecialchars($p['title']).'</h4>';
      if($p['image']) echo '<img src="uploads/'.htmlspecialchars($p['image']).'" style="max-width:200px;display:block;margin-bottom:6px;">';
      echo '<p>'.nl2br(htmlspecialchars(substr($p['description'],0,200))).'...</p></div>';
    }
  } else {
    echo '<p>No projects yet.</p>';
  }
  ?>
</section>

<section>
  <h3>Latest Blogs</h3>
  <?php
  $stmt = $pdo->query('SELECT * FROM blogs ORDER BY created_at DESC LIMIT 3');
  $blogs = $stmt->fetchAll();
  if($blogs){
    foreach($blogs as $b){
      echo '<div class="card"><h4><a href="blog_single.php?id='.$b['id'].'">'.htmlspecialchars($b['title']).'</a></h4>';
      if($b['image']) echo '<img src="uploads/'.htmlspecialchars($b['image']).'" style="max-width:200px;display:block;margin-bottom:6px;">';
      echo '<p>'.nl2br(htmlspecialchars(substr($b['content'],0,200))).'...</p></div>';
    }
  } else {
    echo '<p>No blogs yet.</p>';
  }
  ?>
</section>

<?php require 'includes/footer.php'; ?>