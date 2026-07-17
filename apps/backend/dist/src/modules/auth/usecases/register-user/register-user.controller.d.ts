import { CommandBus } from '@nestjs/cqrs';
import { RegisterUserRequest } from './register-user.request';
import type { RegisterUserResult } from './register-user.result';
export declare class RegisterUserController {
    private readonly commandBus;
    constructor(commandBus: CommandBus);
    register(req: RegisterUserRequest): Promise<RegisterUserResult>;
}
