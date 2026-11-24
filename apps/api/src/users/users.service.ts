import { Injectable } from '@nestjs/common';
import { DbService } from '../db/db.service.js';
import { magicLinks, users } from '../db/schema.js';
import { Resend } from 'resend';

@Injectable()
export class UsersService {
	constructor(private readonly dbService: DbService) {}
	private readonly resend = new Resend(process.env.RESEND_API_KEY);

	async signUp(email: string, name?: string): Promise<void> {
		// Create the User
		const [user] = await this.dbService.db.insert(users).values({ email, name }).returning();

		// Generate Magic Sign-in Link
		const magicLinkToken = crypto.randomUUID();
		const expirationDate = new Date();
		expirationDate.setFullYear(expirationDate.getFullYear() + 1);
		await this.dbService.db
			.insert(magicLinks)
			.values({ token: magicLinkToken, userId: user.id, expiresAt: expirationDate });
		const magicLink = new URL('/verify', process.env.FRONTEND_URL);
		magicLink.searchParams.set('token', magicLinkToken);

		// Send magic link email
		const greeting = user.name ? `Hello, ${user.name}!` : 'Hello!';
		await this.resend.emails.send({
			from: `SpendStop <${process.env.RESEND_SENDER_EMAIL}>`,
			to: email,
			subject: 'Sign in to SpendStop',
			text: `${greeting} Click here to sign in: ${magicLink.toString()}. Do not share this link or email with anyone.`,
		});
	}
}
