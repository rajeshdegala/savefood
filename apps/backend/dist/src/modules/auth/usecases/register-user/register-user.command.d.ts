import type { RegisterUserCommandSchema } from './register-user.command.schema';
export declare class RegisterUserCommand implements RegisterUserCommandSchema {
    readonly name: string;
    readonly phone: string;
    readonly password: string;
    constructor(name: string, phone: string, password: string);
}
