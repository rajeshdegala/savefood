import { Body, Controller, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { RegisterPartnerCommand } from './register-partner.command';
import { RegisterPartnerRequest } from './register-partner.request';
import type { RegisterPartnerResult } from './register-partner.result';

@Controller('auth')
export class RegisterPartnerController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post('register/partner')
  register(@Body() req: RegisterPartnerRequest): Promise<RegisterPartnerResult> {
    return this.commandBus.execute(
      new RegisterPartnerCommand(req.name, req.phone, req.password, req.restaurantName),
    );
  }
}
