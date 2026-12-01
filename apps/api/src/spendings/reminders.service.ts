import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { DbService } from '../db/db.service.js';
import { User, Spending, spendings } from '../db/schema.js';
import { and, eq, lte } from 'drizzle-orm';
import { Resend } from 'resend';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class RemindersService implements OnApplicationBootstrap {
	constructor(
		private readonly dbService: DbService,
		private readonly usersService: UsersService,
	) {}
	private readonly resend = new Resend(process.env.RESEND_API_KEY);

	private readonly checkFrequency = 5 * 60 * 1000; // every 5 minutes

	onApplicationBootstrap(): void {
		void this.tryHandleReminders();
		setInterval(() => {
			void this.tryHandleReminders();
		}, this.checkFrequency);
	}

	async tryHandleReminders(): Promise<void> {
		try {
			await this.handleReminders();
		} catch (error: unknown) {
			console.error('Error handling reminders: ', error);
		}
	}

	async handleReminders(): Promise<void> {
		// 1. Get all overdue reminders
		const overdueReminders: Spending[] = await this.dbService.db
			.select()
			.from(spendings)
			.where(and(lte(spendings.reminderAt, new Date()), eq(spendings.reminderSent, false)));

		// 2. Send the reminder for each
		for (const overdueReminder of overdueReminders) {
			try {
				const user: User | undefined = await this.dbService.getUserFromId(
					overdueReminder.userId,
				);
				if (!user) {
					await this.dbService.db
						.delete(spendings)
						.where(eq(spendings.id, overdueReminder.id));
					continue;
				}

				const greeting = user.name ? `Hello, ${user.name}!` : 'Hello!';
				const purchaseReviewUrl = new URL(
					`/spending/${overdueReminder.id}`,
					process.env.FRONTEND_URL,
				);
				purchaseReviewUrl.searchParams.set(
					'token',
					await this.usersService.createNewMagicLinkFor(user),
				);
				const price = new Intl.NumberFormat(undefined, {
					style: 'currency',
					currency: overdueReminder.currency,
				}).format(overdueReminder.amount / 10_000);
				const { error } = await this.resend.emails.send({
					from: `SpendStop <${process.env.RESEND_SENDER_EMAIL}>`,
					to: user.email,
					subject: 'SpendStop Purchase Reminder',
					text: `${greeting} You were recently looking to buy a ${overdueReminder.name} for ${price}. You can review the purchase here: ${purchaseReviewUrl}`,
				});
				if (error) {
					console.error('Resend failed:', error);
					continue;
				}

				// 2.5 Mark the reminder as sent
				await this.dbService.db
					.update(spendings)
					.set({ reminderSent: true })
					.where(eq(spendings.id, overdueReminder.id));
			} catch (error: unknown) {
				console.error(
					'Sending a reminder failed. Continueing with the others. Error: ',
					error,
				);
			}
		}
	}
}
