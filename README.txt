Vatavruksha - Updated package
--------------------------------
Files added/updated:
- config.php (update DB credentials)
- db.sql (create database and tables)
- includes/header.php, includes/footer.php
- index.php, projects.php, blogs.php, blog_single.php
- admin/ (login.php, dashboard.php, projects.php, blogs.php, logout.php)
- uploads/ (for images)

Quick setup:
1. Copy this directory to your PHP server (e.g., /var/www/html/vatavruksha).
2. Create MySQL database and import db.sql:
   - mysql -u root -p < db.sql
3. Update config.php with DB credentials.
4. Ensure uploads/ is writable by webserver (chmod 775 uploads).
5. Visit /admin/login.php and login with username: admin password: admin123
   (change password immediately).

Note: This is a lightweight starter admin; for production, add CSRF protection, input validation,
stronger authentication, and sanitize file uploads more strictly.

Update: Added Edit functionality for Projects and Blogs in admin panel.
