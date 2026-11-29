PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_magicLinks` (
	`token` text PRIMARY KEY UNIQUE,
	`userId` text NOT NULL UNIQUE,
	`expiresAt` integer NOT NULL,
	CONSTRAINT `fk_magicLinks_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
INSERT INTO `__new_magicLinks`(`token`, `userId`, `expiresAt`) SELECT `token`, `userId`, `expiresAt` FROM `magicLinks`;--> statement-breakpoint
DROP TABLE `magicLinks`;--> statement-breakpoint
ALTER TABLE `__new_magicLinks` RENAME TO `magicLinks`;--> statement-breakpoint
PRAGMA foreign_keys=ON;