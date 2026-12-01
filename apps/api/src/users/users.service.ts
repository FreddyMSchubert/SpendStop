import {
	Injectable,
	NotFoundException,
	ServiceUnavailableException,
	UnauthorizedException,
} from '@nestjs/common';
import { DbService } from '../db/db.service.js';
import { magicLinks, sessions, User, users } from '../db/schema.js';
import { Resend } from 'resend';
import { eq, lt } from 'drizzle-orm';

@Injectable()
export class UsersService {
	constructor(private readonly dbService: DbService) {}
	private readonly resend = new Resend(process.env.RESEND_API_KEY);

	async signUp(email: string, name?: string): Promise<void> {
		// Create the User
		await this.dbService.db
			.insert(users)
			.values({ email: email.toLowerCase(), name })
			.returning();
	}

	async createNewMagicLinkFor(user: User): Promise<string> {
		// clean old magic links
		await this.dbService.db.delete(magicLinks).where(lt(magicLinks.expiresAt, new Date()));

		// create new magic link
		const magicLinkToken = crypto.randomUUID();
		const tokenDurationMs = 15 * 60 * 1000; // 15 Minutes in ms
		const expirationDate = new Date(new Date().getTime() + tokenDurationMs);
		await this.dbService.db
			.insert(magicLinks)
			.values({ token: magicLinkToken, userId: user.id, expiresAt: expirationDate });
		return magicLinkToken;
	}

	async signIn(email: string): Promise<void> {
		const user: User | undefined = await this.dbService.getUserFromEmail(email);
		if (!user) {
			throw new NotFoundException('No account found for this email.');
		}

		// Generate Magic Sign-in Link
		const magicLink = new URL('/verify', process.env.FRONTEND_URL);
		magicLink.searchParams.set('token', await this.createNewMagicLinkFor(user));

		// Send magic link email
		const greeting = user.name ? `Hello, ${user.name}!` : 'Hello!';
		const { error } = await this.resend.emails.send({
			from: `SpendStop <${process.env.RESEND_SENDER_EMAIL}>`,
			to: email,
			subject: 'Sign in to SpendStop',
			text: `${greeting} Click here to sign in: ${magicLink.toString()}. Do not share this link or email with anyone.`,
		});
		if (error) {
			console.error(error);
			throw new ServiceUnavailableException(
				'Could not send the sign-in email. Please try again.',
			);
		}
	}

	async verifyMagicLink(magicToken: string): Promise<string> {
		const user: User | undefined =
			await this.dbService.getUserFromMagicLinkAndInvalidateIt(magicToken);
		if (!user) {
			throw new UnauthorizedException('Magic Link not found, expired, or user not found.');
		}

		const sessionToken = crypto.randomUUID();
		const expirationDate = new Date();
		expirationDate.setFullYear(expirationDate.getFullYear() + 1);
		await this.dbService.db
			.insert(sessions)
			.values({ token: sessionToken, userId: user.id, expiresAt: expirationDate });

		return sessionToken;
	}

	async invalidateSession(sessionToken: string): Promise<void> {
		await this.dbService.db.delete(sessions).where(eq(sessions.token, sessionToken));
	}

	async invalidateAllSessions(userId: string): Promise<void> {
		await this.dbService.db.delete(sessions).where(eq(sessions.userId, userId));
	}

	async getUserFromSessionTokenIfValid(sessionToken?: unknown): Promise<User> {
		if (!sessionToken) {
			throw new UnauthorizedException('Session not found');
		}
		if (typeof sessionToken != 'string') {
			throw new UnauthorizedException('Malformed Session Token');
		}

		const [session] = await this.dbService.db
			.select()
			.from(sessions)
			.where(eq(sessions.token, sessionToken));
		if (!session) {
			throw new UnauthorizedException('Session not found');
		}

		if (new Date() > session.expiresAt) {
			await this.invalidateSession(sessionToken);
			throw new UnauthorizedException('Session outdated, please reauthenticate.');
		}

		const user: User | undefined = await this.dbService.getUserFromId(session.userId);
		if (!user) {
			throw new NotFoundException('Account not found');
		}

		return user;
	}
}
