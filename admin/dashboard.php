<?php
require '../config.php';
if(empty($_SESSION['admin_id'])){ header('Location: login.php'); exit; }
?>
<!doctype html><html><head><meta charset="utf-8"><title>Admin Dashboard</title></head><body>
<h2>Admin Dashboard</h2>
<p><a href="projects.php">Manage Projects</a> | <a href="blogs.php">Manage Blogs</a> | <a href="logout.php">Logout</a></p>
</body></html>