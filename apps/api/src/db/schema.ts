import { sql } from 'drizzle-orm';
import { sqliteTable, integer, text, index, check } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable(
	'users',
	{
		id: text()
			.primaryKey()
			.$defaultFn(() => crypto.randomUUID()),
		email: text('email').notNull().unique(),
		name: text('name'),
	},
	(table) => [
		check('email_length', sql`length(${table.email}) <= 128`),
		check('name_length', sql`length(${table.name}) <= 32`),
	],
);
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export const sessions = sqliteTable('sessions', {
	token: text().notNull().unique().primaryKey(),
	userId: text()
		.notNull()
		.references(() => users.id, {
			onDelete: 'cascade',
		}),
	expiresAt: integer({ mode: 'timestamp' }).notNull(),
});
export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;

export const magicLinks = sqliteTable('magicLinks', {
	token: text().notNull().unique().primaryKey(),
	userId: text()
		.notNull()
		.unique()
		.references(() => users.id, {
			onDelete: 'cascade',
		}),
	expiresAt: integer({ mode: 'timestamp' }).notNull(),
});
export type MagicLink = typeof magicLinks.$inferSelect;
export type NewMagicLink = typeof magicLinks.$inferInsert;

export const spendings = sqliteTable(
	'spendings',
	{
		id: integer('id').primaryKey({ autoIncrement: true }).notNull(),
		userId: text()
			.notNull()
			.references(() => users.id, {
				onDelete: 'cascade',
			}),
		name: text('name').notNull(),
		description: text('description'),
		amount: integer('amount').notNull(),
		currency: text('currency').notNull(),
		url: text('url'),
		reminderAt: integer('reminder_at', { mode: 'timestamp' }).notNull(),
		reminderSent: integer({ mode: 'boolean' }).notNull().default(false),
	},
	(table) => [
		check('spending_name_length', sql`length(${table.name}) <= 64`),
		check('spending_description_length', sql`length(${table.description}) <= 256`),
		index('spendings_reminder_idx').on(table.reminderAt),
	],
);
export type Spending = typeof spendings.$inferSelect;
export type NewSpending = typeof spendings.$inferInsert;
