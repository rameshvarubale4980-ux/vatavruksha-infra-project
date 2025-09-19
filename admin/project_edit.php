<?php
require '../config.php';
if(empty($_SESSION['admin_id'])){ header('Location: login.php'); exit; }

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$stmt = $pdo->prepare('SELECT * FROM projects WHERE id=?');
$stmt->execute([$id]);
$project = $stmt->fetch();
if(!$project){ die('Project not found'); }

if(isset($_POST['title'])){
  $title = $_POST['title'];
  $desc = $_POST['description'];
  $img = $project['image'];
  if(!empty($_FILES['image']['name'])){
    $img = time().'_'.basename($_FILES['image']['name']);
    move_uploaded_file($_FILES['image']['tmp_name'], __DIR__.'/../uploads/'.$img);
  }
  $stmt = $pdo->prepare('UPDATE projects SET title=?, description=?, image=? WHERE id=?');
  $stmt->execute([$title,$desc,$img,$id]);
  header('Location: projects.php'); exit;
}
?>
<!doctype html><html><head><meta charset="utf-8"><title>Edit Project</title></head><body>
<h2>Edit Project</h2>
<p><a href="projects.php">Back to Projects</a></p>
<form method="post" enctype="multipart/form-data">
  <label>Title:<br><input name="title" value="<?php echo htmlspecialchars($project['title']); ?>"></label><br><br>
  <label>Image:<br><input type="file" name="image"></label><br>
  <?php if($project['image']) echo '<img src="../uploads/'.htmlspecialchars($project['image']).'" style="max-width:150px;">'; ?><br><br>
  <label>Description:<br><textarea name="description" rows="8" cols="60"><?php echo htmlspecialchars($project['description']); ?></textarea></label><br><br>
  <button type="submit">Save Changes</button>
</form>
</body></html>