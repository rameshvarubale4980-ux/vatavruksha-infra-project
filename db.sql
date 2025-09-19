-- Database schema for Vatavruksha project
CREATE DATABASE IF NOT EXISTS vatavruksha DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vatavruksha;

CREATE TABLE IF NOT EXISTS admin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS blogs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- sample admin: username: admin, password: admin123 (PLEASE change after import)
INSERT INTO admin (username, password) VALUES ('admin', '$2y$10$Qe0n1fKXQyqz1zqf1h6q2eWJQbRZVQ9p1G5cKq6rY8uF1Zp3Aq8wS');
-- The password hash above is bcrypt of 'admin123' (for convenience). Replace in production.
