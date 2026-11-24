CREATE TABLE `magicLinks` (
	`token` text PRIMARY KEY UNIQUE,
	`userId` text,
	`expiresAt` integer NOT NULL,
	CONSTRAINT `fk_magicLinks_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`token` text PRIMARY KEY UNIQUE,
	`userId` text,
	`expiresAt` integer NOT NULL,
	CONSTRAINT `fk_sessions_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);
