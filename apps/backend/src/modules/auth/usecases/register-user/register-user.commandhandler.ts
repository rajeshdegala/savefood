import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthRepository } from '../../repositories/auth.repository';
import { RegisterUserCommand } from './register-user.command';
import { PhoneAlreadyRegisteredException } from './register-user.exception';
import type { RegisterUserResult } from './register-user.result';

const SALT_ROUNDS = 10;

@CommandHandler(RegisterUserCommand)
export class RegisterUserCommandHandler
  implements ICommandHandler<RegisterUserCommand, RegisterUserResult>
{
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwt: JwtService,
  ) {}

  async execute({ name, phone, password }: RegisterUserCommand): Promise<RegisterUserResult> {
    const existing = await this.authRepository.findByPhone(phone);
    if (existing) throw new PhoneAlreadyRegisteredException();

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await this.authRepository.createUser({ phone, passwordHash, name });

    return {
      accessToken: await this.jwt.signAsync({ sub: user.id, role: user.role }),
      user: { id: user.id, phone: user.phone, role: user.role, name: user.customer?.name ?? null },
    };
  }
}
