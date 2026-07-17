import type { RegisterPartnerCommandSchema } from './register-partner.command.schema';
export declare class RegisterPartnerCommand implements RegisterPartnerCommandSchema {
    readonly name: string;
    readonly phone: string;
    readonly password: string;
    readonly restaurantName: string;
    constructor(name: string, phone: string, password: string, restaurantName: string);
}
