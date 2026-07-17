import { Body, Controller, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { RegisterUserCommand } from './register-user.command';
import { RegisterUserRequest } from './register-user.request';
import type { RegisterUserResult } from './register-user.result';

@Controller('auth')
export class RegisterUserController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post('register/user')
  register(@Body() req: RegisterUserRequest): Promise<RegisterUserResult> {
    return this.commandBus.execute(new RegisterUserCommand(req.name, req.phone, req.password));
  }
}
