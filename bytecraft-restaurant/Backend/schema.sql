CREATE DATABASE IF NOT EXISTS `BC`;
USE `BC`;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  diet VARCHAR(50) NOT NULL DEFAULT 'Unspecified',
  vip BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

INSERT INTO admins (username, password)
SELECT 'admin', 'admin123'
WHERE NOT EXISTS (SELECT 1 FROM admins WHERE username = 'admin');

-- Orders placed via Order Online / Pay by Visa. `username` is not a hard FK
-- because checkout allows a 'guest' user with no row in `users`.
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  diet VARCHAR(50) NOT NULL DEFAULT 'Unspecified',
  order_type VARCHAR(50) NOT NULL DEFAULT 'Dine In',
  kcal INT NOT NULL DEFAULT 0,
  status VARCHAR(30) NOT NULL DEFAULT 'Preparing',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- One order has many line items (one-to-many).
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  ingredient VARCHAR(100) NOT NULL,
  grams INT,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Saved cards, one user has many cards (one-to-many). Only the last 4 digits
-- are stored - never the full card number or the CVV.
CREATE TABLE IF NOT EXISTS cards (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  owner_name VARCHAR(100) NOT NULL,
  card_last4 VARCHAR(4) NOT NULL,
  exp_month VARCHAR(20) NOT NULL,
  exp_year VARCHAR(10) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

-- Library lab (Members/Books), merged into this same `BC` database so the
-- whole app runs off one server + one database.
CREATE TABLE IF NOT EXISTS Members
(
  MemberID INT AUTO_INCREMENT PRIMARY KEY,
  FullName VARCHAR(100) NOT NULL,
  Phone VARCHAR(20) NOT NULL,
  MembershipDate DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS Books
(
  BookID INT AUTO_INCREMENT PRIMARY KEY,
  Title VARCHAR(150) NOT NULL,
  Author VARCHAR(100) NOT NULL,
  BorrowDate DATE NOT NULL,
  MemberID INT,
  FOREIGN KEY (MemberID)
    REFERENCES Members(MemberID)
    ON DELETE SET NULL
);
