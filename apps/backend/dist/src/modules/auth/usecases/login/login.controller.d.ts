import { CommandBus } from '@nestjs/cqrs';
import { LoginRequest } from './login.request';
import type { LoginResult } from './login.result';
export declare class LoginController {
    private readonly commandBus;
    constructor(commandBus: CommandBus);
    login(req: LoginRequest): Promise<LoginResult>;
}
