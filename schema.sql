-- SQL Schema for STK Technical Test - Menu Tree System
-- This file is for reference. The NestJS app using TypeORM with `synchronize: true` 
-- will automatically generate these tables upon running `npm run start:dev`.

CREATE DATABASE IF NOT EXISTS `stk_menu_db`;
USE `stk_menu_db`;

-- Drop table if exists to prevent conflicts during manual import
DROP TABLE IF EXISTS `menus`;

-- Create menus table
CREATE TABLE `menus` (
  `id` varchar(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `parent_id` varchar(36) DEFAULT NULL,
  `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  `updated_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  PRIMARY KEY (`id`),
  KEY `FK_menus_parent_id` (`parent_id`),
  CONSTRAINT `FK_menus_parent_id` FOREIGN KEY (`parent_id`) REFERENCES `menus` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert initial root menu data (Optional)
INSERT INTO `menus` (`id`, `name`, `parent_id`, `created_at`, `updated_at`) VALUES
('e8784d0b-4654-46cf-ab2d-0b7c7bfa3a99', 'Systems', NULL, NOW(), NOW());
