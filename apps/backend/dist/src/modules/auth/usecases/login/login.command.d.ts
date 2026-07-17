import type { LoginCommandSchema } from './login.command.schema';
export declare class LoginCommand implements LoginCommandSchema {
    readonly phone: string;
    readonly password: string;
    constructor(phone: string, password: string);
}
