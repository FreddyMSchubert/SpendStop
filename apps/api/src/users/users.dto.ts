import { IsEmail, IsString, IsOptional } from 'class-validator';

export class SignUpDto {
	@IsEmail()
	email!: string;

	@IsOptional()
	@IsString()
	name?: string;
}

export class SignInDto {
	@IsEmail()
	email!: string;
}

export class VerifyMagicLinkDto {
	@IsString()
	token!: string;
}
