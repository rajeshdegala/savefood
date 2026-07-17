import type { RegisterPartnerCommandSchema } from './register-partner.command.schema';

export class RegisterPartnerCommand implements RegisterPartnerCommandSchema {
  constructor(
    public readonly name: string,
    public readonly phone: string,
    public readonly password: string,
    public readonly restaurantName: string,
  ) {}
}
