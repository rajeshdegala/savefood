import type { RegisterUserCommandSchema } from './register-user.command.schema';

export class RegisterUserCommand implements RegisterUserCommandSchema {
  constructor(
    public readonly name: string,
    public readonly phone: string,
    public readonly password: string,
  ) {}
}
