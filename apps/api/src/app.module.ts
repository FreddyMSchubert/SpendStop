import 'dotenv/config';
import { Module } from '@nestjs/common';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/better-sqlite3';

import { AppController } from './app.controller.js';
import { UsersModule } from './users/users.module.js';
import { SpendingsModule } from './spendings/spendings.module.js';

const dbFileName = process.env.DB_FILE_NAME;
if (!dbFileName) {
	throw new Error('DB_FILE_NAME environment variable is missing');
}

@Module({
	imports: [
		DrizzleModule.forRoot({
			drizzle,
			connection: dbFileName,
		}),
		UsersModule,
		SpendingsModule,
	],
	controllers: [AppController],
})
export class AppModule {}
