import type { LoginCommandSchema } from './login.command.schema';

export class LoginCommand implements LoginCommandSchema {
  constructor(
    public readonly phone: string,
    public readonly password: string,
  ) {}
}
