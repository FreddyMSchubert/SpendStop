import { Injectable } from '@nestjs/common';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';

@Injectable()
export class DbService {
	private readonly sqlite = new Database(process.env.DB_FILE_NAME);

	readonly db = drizzle({ client: this.sqlite });

	constructor() {
		this.sqlite.pragma('foreign_keys = ON');
	}
}
