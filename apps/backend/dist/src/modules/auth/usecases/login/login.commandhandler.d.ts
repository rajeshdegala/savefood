import { ICommandHandler } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';
import { AuthRepository } from '../../repositories/auth.repository';
import { LoginCommand } from './login.command';
import type { LoginResult } from './login.result';
export declare class LoginCommandHandler implements ICommandHandler<LoginCommand, LoginResult> {
    private readonly authRepository;
    private readonly jwt;
    constructor(authRepository: AuthRepository, jwt: JwtService);
    execute({ phone, password }: LoginCommand): Promise<LoginResult>;
}
