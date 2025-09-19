<?php
require '../config.php';
if(empty($_SESSION['admin_id'])){ header('Location: login.php'); exit; }

// handle add
if(isset($_POST['action']) && $_POST['action']=='add'){
  $title = $_POST['title']; $content = $_POST['content']; $img='';
  if(!empty($_FILES['image']['name'])){
    $img = time().'_'.basename($_FILES['image']['name']);
    move_uploaded_file($_FILES['image']['tmp_name'], __DIR__.'/../uploads/'.$img);
  }
  $stmt = $pdo->prepare('INSERT INTO blogs (title,content,image) VALUES (?,?,?)');
  $stmt->execute([$title,$content,$img]);
  header('Location: blogs.php'); exit;
}

// handle delete
if(isset($_GET['delete'])){
  $id = (int)$_GET['delete'];
  $stmt = $pdo->prepare('DELETE FROM blogs WHERE id=?');
  $stmt->execute([$id]);
  header('Location: blogs.php'); exit;
}

// fetch
$rows = $pdo->query('SELECT * FROM blogs ORDER BY created_at DESC')->fetchAll();
?>
<!doctype html><html><head><meta charset="utf-8"><title>Manage Blogs</title></head><body>
<h2>Manage Blogs</h2>
<p><a href="dashboard.php">Back</a></p>

<h3>Add Blog</h3>
<form method="post" enctype="multipart/form-data">
  <input type="hidden" name="action" value="add">
  <label>Title: <input name="title" required></label><br><br>
  <label>Image: <input type="file" name="image"></label><br><br>
  <label>Content:<br><textarea name="content" rows="8" cols="60"></textarea></label><br><br>
  <button type="submit">Add</button>
</form>

<h3>Existing Blogs</h3>
<?php
if($rows){
  foreach($rows as $r){
    echo '<div style="border:1px solid #ddd;padding:8px;margin:8px 0;">';
    echo '<strong>'.htmlspecialchars($r['title']).'</strong> - <a href="blog_edit.php?id='.$r['id'].'">Edit</a> | <a href="?delete='.$r['id'].'" onclick="return confirm(\'Delete?\')">Delete</a><br>';
    if($r['image']) echo '<img src="../uploads/'.htmlspecialchars($r['image']).'" style="max-width:120px;display:block;margin:6px 0;">';
    echo '<p>'.nl2br(htmlspecialchars($r['content'])).'</p></div>';
  }
} else echo '<p>No blogs yet.</p>';
?>
</body></html>