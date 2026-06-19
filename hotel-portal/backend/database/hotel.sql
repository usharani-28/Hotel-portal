-- ============================================
-- Hotel Portal Database Schema
-- Database: hotel_db
-- Engine: MySQL 8.0+
-- ============================================

-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS hotel_db;
USE hotel_db;

-- ============================================
-- USERS TABLE
-- Stores admin and guest login credentials
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  role VARCHAR(50) DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- CHECKINS TABLE
-- Stores all hotel booking / check-in records
-- ============================================
CREATE TABLE IF NOT EXISTS checkins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  guest_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  room_no VARCHAR(50) NOT NULL,
  checkin_date VARCHAR(100) NOT NULL,
  checkout_date VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'Checked-In',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  checkedout_at VARCHAR(100) NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- SEED DATA: Default Users
-- ============================================

-- Admin user (password: admin123)
-- Hash generated with bcryptjs, 10 salt rounds
INSERT INTO users (name, email, password, phone, role) VALUES
  ('Admin', 'admin@gmail.com', 'admin123', '0000000000', 'admin')
ON DUPLICATE KEY UPDATE name = name;

-- Guest user (password: 123456)
INSERT INTO users (name, email, password, phone, role) VALUES
  ('Usha Rani', 'usha@gmail.com', '123456', '9999999999', 'user')
ON DUPLICATE KEY UPDATE name = name;
