import { IsDateString, IsEnum, IsNumber, IsOptional, IsString, IsUrl, Min } from 'class-validator';
import { DealCategory } from '@prisma/client';

export class CreateDealRequest {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  contactPhone?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsUrl({ require_tld: false })
  imageUrl?: string;

  @IsOptional()
  @IsEnum(DealCategory)
  category?: DealCategory;

  @IsNumber()
  @Min(1)
  quantity: number;

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  originalPrice?: number;

  @IsDateString()
  expiresAt: string;
}
