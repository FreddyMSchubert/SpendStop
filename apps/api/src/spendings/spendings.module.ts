import { Module } from '@nestjs/common';
import { DbModule } from '../db/db.module.js';
import { SpendingsService } from './spendings.service.js';
import { SpendingsController } from './spendings.controller.js';
import { UsersModule } from '../users/users.module.js';

@Module({
	imports: [DbModule, UsersModule],
	controllers: [SpendingsController],
	providers: [SpendingsService],
})
export class SpendingsModule {}
