import {
	Body,
	Controller,
	Cookies,
	Get,
	HttpCode,
	NotFoundException,
	ParseIntPipe,
	Post,
	Query,
} from '@nestjs/common';
import { SpendingsService } from './spendings.service.js';
import { NewSpendingDto } from './spendings.dto.js';
import { UsersService } from '../users/users.service.js';
import { spendings } from '../db/schema.js';
import { DbService } from '../db/db.service.js';
import { and, eq } from 'drizzle-orm';

@Controller('/spendings')
export class SpendingsController {
	constructor(
		private readonly dbService: DbService,
		private readonly spendingsService: SpendingsService,
		private readonly usersService: UsersService,
	) {}

	@Post()
	@HttpCode(200)
	async newSpending(@Cookies('session') sessionToken: unknown, @Body() body: NewSpendingDto) {
		const user = await this.usersService.getUserFromSessionTokenIfValid(sessionToken);
		await this.spendingsService.createSpending(
			user,
			body.name,
			body.description,
			body.amount,
			body.currency,
			body.url,
			body.reminderAt,
		);
	}

	@Get()
	@HttpCode(200)
	async getSpending(
		@Cookies('session') sessionToken: unknown,
		@Query('id', new ParseIntPipe({ optional: true })) spendingId?: number,
	) {
		const user = await this.usersService.getUserFromSessionTokenIfValid(sessionToken);

		const results = await this.dbService.db
			.select({
				id: spendings.id,
				name: spendings.name,
				description: spendings.description,
				amount: spendings.amount,
				currency: spendings.currency,
				url: spendings.url,
				reminderAt: spendings.reminderAt,
			})
			.from(spendings)
			.where(
				and(
					eq(spendings.userId, user.id),
					spendingId !== undefined ? eq(spendings.id, spendingId) : undefined,
				),
			);

		if (spendingId !== undefined) {
			if (!results.length) {
				throw new NotFoundException('No spending with this id found for your user');
			}

			return results[0];
		}

		return results;
	}
}
