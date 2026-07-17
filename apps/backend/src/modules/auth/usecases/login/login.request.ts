import { IsString } from 'class-validator';

export class LoginRequest {
  @IsString()
  phone: string;

  @IsString()
  password: string;
}
