import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { SignUpDto } from './users.dto.js';

@Controller('/users')
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Post('/sign-up')
	@HttpCode(200)
	async signUp(@Body() body: SignUpDto) {
		await this.usersService.signUp(body.email, body.name);

		return { status: 'success' };
	}
}
