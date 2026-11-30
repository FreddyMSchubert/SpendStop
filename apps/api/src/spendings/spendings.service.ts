import { Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service.js';
import { spendings, User } from '../db/schema.js';

@Injectable()
export class SpendingsService {
	constructor(private readonly dbService: DbService) {}

	async createSpending(
		user: User,
		name: string,
		description: string | undefined,
		amount: number,
		currency: string,
		url: string | undefined,
		reminderAt: Date,
	): Promise<void> {
		await this.dbService.db
			.insert(spendings)
			.values({ userId: user.id, name, description, amount, currency, url, reminderAt });
	}
}
