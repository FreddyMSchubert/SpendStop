import {
	Body,
	Controller,
	Cookies,
	HttpCode,
	Post,
	Res,
	UnauthorizedException,
} from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';
import { SignInDto, SignUpDto, VerifyMagicLinkDto } from './users.dto.js';

import type { CookieOptions } from 'express';

const SESSION_COOKIE_OPTIONS: CookieOptions = {
	httpOnly: true,
	secure: process.env.NODE_ENV === 'production',
	sameSite: 'lax',
	path: '/',
};

@Controller('/users')
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Post('/sign-up')
	@HttpCode(200)
	async signUp(@Body() body: SignUpDto) {
		await this.usersService.signUp(body.email, body.name);
	}

	@Post('/sign-in')
	@HttpCode(200)
	async signIn(@Body() body: SignInDto) {
		await this.usersService.signIn(body.email);
	}

	@Post('/verify-magic-link')
	@HttpCode(200)
	async verifyMagicLink(
		@Body() body: VerifyMagicLinkDto,
		@Res({ passthrough: true }) res: Response,
	) {
		const sessionToken = await this.usersService.verifyMagicLink(body.token);

		res.cookie('session', sessionToken, {
			...SESSION_COOKIE_OPTIONS,
			maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
		});
	}

	@Post('/sign-out')
	@HttpCode(200)
	async signOut(
		@Cookies('session') sessionToken: unknown,
		@Res({ passthrough: true }) res: Response,
	) {
		if (typeof sessionToken != 'string') {
			throw new UnauthorizedException('Malformed Session Token');
		}
		await this.usersService.invalidateSession(sessionToken);
		res.clearCookie('session', SESSION_COOKIE_OPTIONS);
	}

	@Post('sign-out-everywhere')
	@HttpCode(200)
	async signOutEverywhere(
		@Cookies('session') sessionToken: unknown,
		@Res({ passthrough: true }) res: Response,
	) {
		if (typeof sessionToken != 'string') {
			throw new UnauthorizedException('Malformed Session Token');
		}
		const user = await this.usersService.getUserFromSessionTokenIfValid(sessionToken);
		if (user != undefined) {
			await this.usersService.invalidateAllSessions(user.id);
			res.clearCookie('session', SESSION_COOKIE_OPTIONS);
		}
	}
}
