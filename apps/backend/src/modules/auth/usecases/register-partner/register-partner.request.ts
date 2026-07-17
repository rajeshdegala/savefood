import { IsString, MinLength } from 'class-validator';

export class RegisterPartnerRequest {
  @IsString()
  name: string;

  @IsString()
  phone: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  restaurantName: string;
}
