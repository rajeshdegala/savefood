import { ICommandHandler } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';
import { AuthRepository } from '../../repositories/auth.repository';
import { RegisterPartnerCommand } from './register-partner.command';
import type { RegisterPartnerResult } from './register-partner.result';
export declare class RegisterPartnerCommandHandler implements ICommandHandler<RegisterPartnerCommand, RegisterPartnerResult> {
    private readonly authRepository;
    private readonly jwt;
    constructor(authRepository: AuthRepository, jwt: JwtService);
    execute({ name, phone, password, restaurantName }: RegisterPartnerCommand): Promise<RegisterPartnerResult>;
}
