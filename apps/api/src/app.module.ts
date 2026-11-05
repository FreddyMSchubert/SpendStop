import "dotenv/config";
import { Module } from "@nestjs/common";
import { DrizzleModule } from "@nestjs/drizzle";
import { drizzle } from "drizzle-orm/better-sqlite3";

import { AppController } from "./app.controller.js";

@Module({
    imports: [
        DrizzleModule.forRoot({
            drizzle,
            connection: process.env.DB_FILE_NAME!,
        }),
    ],
    controllers: [AppController],
})
export class AppModule {}
