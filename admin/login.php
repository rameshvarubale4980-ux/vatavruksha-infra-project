<?php
require '../config.php';
if(isset($_POST['username'])){
  $u = $_POST['username'];
  $p = $_POST['password'];
  $stmt = $pdo->prepare('SELECT * FROM admin WHERE username = ?');
  $stmt->execute([$u]);
  $a = $stmt->fetch();
  if($a && password_verify($p, $a['password'])){
    $_SESSION['admin_id'] = $a['id'];
    header('Location: dashboard.php'); exit;
  } else {
    $error = 'Invalid credentials';
  }
}
?>
<!doctype html><html><head><meta charset="utf-8"><title>Admin Login</title></head><body>
<h2>Admin Login</h2>
<?php if(!empty($error)) echo '<p style="color:red">'.htmlspecialchars($error).'</p>'; ?>
<form method="post">
  <label>Username: <input name="username"></label><br><br>
  <label>Password: <input type="password" name="password"></label><br><br>
  <button type="submit">Login</button>
</form>
</body></html>