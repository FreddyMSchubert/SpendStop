/// <reference types="node" />
import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const dbFileName = process.env.DB_FILE_NAME;

if (!dbFileName) {
	throw new Error('DB_FILE_NAME environment variable is missing');
}

export default defineConfig({
	schema: './src/db/schema.ts',
	out: './drizzle',
	dialect: 'sqlite',
	dbCredentials: {
		url: dbFileName,
	},
});
