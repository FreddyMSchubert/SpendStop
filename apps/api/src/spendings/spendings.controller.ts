import { Body, Controller, Cookies, HttpCode, Post } from '@nestjs/common';
import { SpendingsService } from './spendings.service.js';
import { NewSpendingDto } from './spendings.dto.js';
import { UsersService } from '../users/users.service.js';

@Controller('/spendings')
export class SpendingsController {
	constructor(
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
}
