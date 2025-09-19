<?php
require '../config.php';
if(empty($_SESSION['admin_id'])){ header('Location: login.php'); exit; }

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$stmt = $pdo->prepare('SELECT * FROM blogs WHERE id=?');
$stmt->execute([$id]);
$blog = $stmt->fetch();
if(!$blog){ die('Blog not found'); }

if(isset($_POST['title'])){
  $title = $_POST['title'];
  $content = $_POST['content'];
  $img = $blog['image'];
  if(!empty($_FILES['image']['name'])){
    $img = time().'_'.basename($_FILES['image']['name']);
    move_uploaded_file($_FILES['image']['tmp_name'], __DIR__.'/../uploads/'.$img);
  }
  $stmt = $pdo->prepare('UPDATE blogs SET title=?, content=?, image=? WHERE id=?');
  $stmt->execute([$title,$content,$img,$id]);
  header('Location: blogs.php'); exit;
}
?>
<!doctype html><html><head><meta charset="utf-8"><title>Edit Blog</title></head><body>
<h2>Edit Blog</h2>
<p><a href="blogs.php">Back to Blogs</a></p>
<form method="post" enctype="multipart/form-data">
  <label>Title:<br><input name="title" value="<?php echo htmlspecialchars($blog['title']); ?>"></label><br><br>
  <label>Image:<br><input type="file" name="image"></label><br>
  <?php if($blog['image']) echo '<img src="../uploads/'.htmlspecialchars($blog['image']).'" style="max-width:150px;">'; ?><br><br>
  <label>Content:<br><textarea name="content" rows="10" cols="60"><?php echo htmlspecialchars($blog['content']); ?></textarea></label><br><br>
  <button type="submit">Save Changes</button>
</form>
</body></html>