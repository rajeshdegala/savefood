import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthRepository } from '../../repositories/auth.repository';
import { RegisterPartnerCommand } from './register-partner.command';
import { PartnerPhoneAlreadyRegisteredException } from './register-partner.exception';
import type { RegisterPartnerResult } from './register-partner.result';

const SALT_ROUNDS = 10;

@CommandHandler(RegisterPartnerCommand)
export class RegisterPartnerCommandHandler
  implements ICommandHandler<RegisterPartnerCommand, RegisterPartnerResult>
{
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwt: JwtService,
  ) {}

  async execute({ name, phone, password, restaurantName }: RegisterPartnerCommand): Promise<RegisterPartnerResult> {
    const existing = await this.authRepository.findByPhone(phone);
    if (existing) throw new PartnerPhoneAlreadyRegisteredException();

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await this.authRepository.createPartner({ phone, passwordHash, restaurantName });

    return {
      accessToken: await this.jwt.signAsync({ sub: user.id, role: user.role }),
      user: {
        id: user.id,
        phone: user.phone,
        role: user.role,
        name: user.restaurant?.name ?? null,
        restaurantId: user.restaurant?.id ?? null,
      },
    };
  }
}
