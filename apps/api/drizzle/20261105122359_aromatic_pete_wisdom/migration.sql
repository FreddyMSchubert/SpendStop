CREATE TABLE `spendings` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`userId` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`reminder_at` integer NOT NULL,
	CONSTRAINT `fk_spendings_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE,
	CONSTRAINT "spending_name_length" CHECK(length("name") <= 64),
	CONSTRAINT "spending_description_length" CHECK(length("description") <= 256)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY,
	`email` text NOT NULL UNIQUE,
	`name` text,
	CONSTRAINT "email_length" CHECK(length("email") <= 128),
	CONSTRAINT "name_length" CHECK(length("name") <= 32)
);
--> statement-breakpoint
CREATE INDEX `spendings_reminder_idx` ON `spendings` (`reminder_at`);