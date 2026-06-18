-- ============================================
-- Management Dashboard - Database Schema
-- Database: management_dashboard
-- ============================================

CREATE DATABASE IF NOT EXISTS management_dashboard
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE management_dashboard;

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS records (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(255) NOT NULL,
  category_id INT NOT NULL,
  status ENUM('active', 'completed', 'pending') NOT NULL DEFAULT 'pending',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX idx_status (status),
  INDEX idx_category (category_id),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO categories (name) VALUES
  ('Technology'),
  ('Marketing'),
  ('Finance'),
  ('Human Resources'),
  ('Operations'),
  ('Sales'),
  ('Design'),
  ('Engineering');

INSERT INTO records (name, email, category_id, status, description) VALUES
  ('Alice Johnson',   'alice@example.com',   1, 'active',    'Senior software engineer working on the core platform.'),
  ('Bob Smith',       'bob@example.com',     2, 'completed', 'Q1 marketing campaign for product launch.'),
  ('Carol Williams',  'carol@example.com',   3, 'pending',   'Annual financial audit preparation.'),
  ('David Brown',     'david@example.com',   4, 'active',    'New hire onboarding process optimization.'),
  ('Eva Martinez',    'eva@example.com',     5, 'completed', 'Warehouse logistics automation project.'),
  ('Frank Lee',       'frank@example.com',   6, 'active',    'Enterprise sales pipeline management.'),
  ('Grace Chen',      'grace@example.com',   7, 'pending',   'UI/UX redesign for mobile application.'),
  ('Henry Taylor',    'henry@example.com',   8, 'active',    'Backend API performance optimization.'),
  ('Iris Davis',      'iris@example.com',    1, 'completed', 'Cloud migration strategy implementation.'),
  ('Jack Wilson',     'jack@example.com',    2, 'pending',   'Social media content calendar planning.'),
  ('Karen Moore',     'karen@example.com',   3, 'active',    'Budget forecasting for next fiscal year.'),
  ('Leo Anderson',    'leo@example.com',     4, 'completed', 'Employee satisfaction survey analysis.'),
  ('Mia Thomas',      'mia@example.com',     5, 'pending',   'Supply chain optimization initiative.'),
  ('Noah Jackson',    'noah@example.com',    6, 'active',    'Client relationship management system setup.'),
  ('Olivia White',    'olivia@example.com',  7, 'completed', 'Brand guideline documentation project.'),
  ('Peter Harris',    'peter@example.com',   8, 'pending',   'Code review automation tool development.'),
  ('Quinn Martin',    'quinn@example.com',   1, 'active',    'Data pipeline architecture design.'),
  ('Rachel Garcia',   'rachel@example.com',  2, 'completed', 'Email marketing automation workflow.'),
  ('Sam Robinson',    'sam@example.com',     3, 'pending',   'Risk assessment and mitigation plan.'),
  ('Tina Clark',      'tina@example.com',    4, 'active',    'Team building event coordination.');
