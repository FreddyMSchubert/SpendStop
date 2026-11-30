import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from './users.service.js';
import { SignInDto, SignUpDto, VerifyMagicLinkDto } from './users.dto.js';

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
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			path: '/',
			maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
		});
	}
}
