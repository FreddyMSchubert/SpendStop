import { Injectable } from '@nestjs/common';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { magicLinks, User, users } from './schema.js';
import { eq } from 'drizzle-orm';

@Injectable()
export class DbService {
	private readonly sqlite = new Database(process.env.DB_FILE_NAME);

	readonly db = drizzle({ client: this.sqlite });

	constructor() {
		this.sqlite.pragma('foreign_keys = ON');
	}

	async getUserFromEmail(email: string): Promise<User | undefined> {
		const [user] = await this.db
			.select()
			.from(users)
			.where(eq(users.email, email.toLowerCase()));
		return user;
	}

	async getUserFromId(userId: string): Promise<User | undefined> {
		const [user] = await this.db.select().from(users).where(eq(users.id, userId));
		return user;
	}

	async getUserFromMagicLinkAndInvalidateIt(token: string): Promise<User | undefined> {
		const [magicLinkRow] = await this.db
			.delete(magicLinks)
			.where(eq(magicLinks.token, token))
			.returning();
		if (magicLinkRow && new Date() <= magicLinkRow.expiresAt) {
			return this.getUserFromId(magicLinkRow.userId);
		}
		return undefined;
	}
}
