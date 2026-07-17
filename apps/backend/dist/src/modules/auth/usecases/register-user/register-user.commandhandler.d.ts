import { ICommandHandler } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';
import { AuthRepository } from '../../repositories/auth.repository';
import { RegisterUserCommand } from './register-user.command';
import type { RegisterUserResult } from './register-user.result';
export declare class RegisterUserCommandHandler implements ICommandHandler<RegisterUserCommand, RegisterUserResult> {
    private readonly authRepository;
    private readonly jwt;
    constructor(authRepository: AuthRepository, jwt: JwtService);
    execute({ name, phone, password }: RegisterUserCommand): Promise<RegisterUserResult>;
}
