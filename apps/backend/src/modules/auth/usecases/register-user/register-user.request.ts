import { IsString, MinLength } from 'class-validator';

export class RegisterUserRequest {
  @IsString()
  name: string;

  @IsString()
  phone: string;

  @IsString()
  @MinLength(6)
  password: string;
}
