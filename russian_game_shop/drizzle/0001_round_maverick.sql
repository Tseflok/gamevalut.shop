CREATE TABLE `categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nameRu` varchar(255) NOT NULL,
	`nameEn` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`description` text,
	`icon` varchar(500),
	`displayOrder` int NOT NULL DEFAULT 0,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `categories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `orderItems` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`productId` int NOT NULL,
	`productNameRu` varchar(255) NOT NULL,
	`productNameEn` varchar(255) NOT NULL,
	`quantity` int NOT NULL DEFAULT 1,
	`priceKopecks` int NOT NULL,
	`totalKopecks` int NOT NULL,
	`deliveryCode` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `orderItems_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`orderNumber` varchar(64) NOT NULL,
	`status` enum('pending','paid','processing','completed','cancelled','refunded') NOT NULL DEFAULT 'pending',
	`totalKopecks` int NOT NULL,
	`currency` varchar(3) NOT NULL DEFAULT 'RUB',
	`customerEmail` varchar(320) NOT NULL,
	`customerName` varchar(255),
	`paymentMethod` varchar(64),
	`paymentSystem` varchar(64),
	`paymentId` varchar(255),
	`paidAt` timestamp,
	`deliveryEmail` varchar(320),
	`deliveryData` text,
	`deliveredAt` timestamp,
	`customerNote` text,
	`adminNote` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`),
	CONSTRAINT `orders_orderNumber_unique` UNIQUE(`orderNumber`)
);
--> statement-breakpoint
CREATE TABLE `payments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`orderId` int NOT NULL,
	`paymentSystem` varchar(64) NOT NULL,
	`transactionId` varchar(255) NOT NULL,
	`amountKopecks` int NOT NULL,
	`currency` varchar(3) NOT NULL DEFAULT 'RUB',
	`status` enum('pending','processing','completed','failed','refunded') NOT NULL DEFAULT 'pending',
	`paymentMethod` varchar(64),
	`callbackData` text,
	`errorMessage` text,
	`paidAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `payments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` int AUTO_INCREMENT NOT NULL,
	`categoryId` int NOT NULL,
	`nameRu` varchar(255) NOT NULL,
	`nameEn` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`descriptionRu` text,
	`descriptionEn` text,
	`priceKopecks` int NOT NULL,
	`originalPriceKopecks` int,
	`currency` varchar(3) NOT NULL DEFAULT 'RUB',
	`imageUrl` varchar(500),
	`thumbnailUrl` varchar(500),
	`characteristicsRu` text,
	`characteristicsEn` text,
	`deliveryMethod` enum('instant','email','manual') NOT NULL DEFAULT 'instant',
	`deliveryTimeMinutes` int NOT NULL DEFAULT 5,
	`stock` int NOT NULL DEFAULT 0,
	`isActive` boolean NOT NULL DEFAULT true,
	`isFeatured` boolean NOT NULL DEFAULT false,
	`displayOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `products_id` PRIMARY KEY(`id`),
	CONSTRAINT `products_slug_unique` UNIQUE(`slug`)
);
