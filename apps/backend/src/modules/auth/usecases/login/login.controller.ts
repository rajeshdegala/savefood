import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { LoginCommand } from './login.command';
import { LoginRequest } from './login.request';
import type { LoginResult } from './login.result';

@Controller('auth')
export class LoginController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() req: LoginRequest): Promise<LoginResult> {
    return this.commandBus.execute(new LoginCommand(req.phone, req.password));
  }
}
