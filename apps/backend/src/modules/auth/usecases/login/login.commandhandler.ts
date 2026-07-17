import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthRepository } from '../../repositories/auth.repository';
import { LoginCommand } from './login.command';
import { InvalidCredentialsException } from './login.exception';
import type { LoginResult } from './login.result';

@CommandHandler(LoginCommand)
export class LoginCommandHandler implements ICommandHandler<LoginCommand, LoginResult> {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwt: JwtService,
  ) {}

  async execute({ phone, password }: LoginCommand): Promise<LoginResult> {
    const user = await this.authRepository.findByPhone(phone);
    if (!user) throw new InvalidCredentialsException();

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new InvalidCredentialsException();

    return {
      accessToken: await this.jwt.signAsync({ sub: user.id, role: user.role }),
      user: {
        id: user.id,
        phone: user.phone,
        role: user.role,
        name: user.customer?.name ?? user.restaurant?.name ?? null,
        ...(user.restaurant && { restaurantId: user.restaurant.id }),
      },
    };
  }
}
