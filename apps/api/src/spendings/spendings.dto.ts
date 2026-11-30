import {
	IsDate,
	IsInt,
	IsISO4217CurrencyCode,
	IsOptional,
	IsString,
	IsUrl,
	MaxLength,
	Min,
	MinDate,
	MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class NewSpendingDto {
	@IsString()
	@MinLength(1)
	@MaxLength(64)
	name!: string;

	@IsString()
	@IsOptional()
	@MaxLength(256)
	description?: string;

	@IsInt()
	@Min(0)
	amount!: number; // value * 10000, so e.g. 4,50£ = 45000

	@IsISO4217CurrencyCode()
	currency!: string; // e.g. USD, GBP

	@IsUrl()
	@MaxLength(1024)
	@IsOptional()
	url?: string;

	@Type(() => Date)
	@IsDate()
	@MinDate(() => new Date())
	reminderAt!: Date;
}
