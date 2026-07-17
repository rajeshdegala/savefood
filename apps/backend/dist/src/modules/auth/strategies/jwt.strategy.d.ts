import { ConfigService } from '@nestjs/config';
import { Role } from '@prisma/client';
type JwtPayload = {
    sub: string;
    role: Role;
};
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    constructor(config: ConfigService);
    validate(payload: JwtPayload): {
        userId: string;
        role: import("@prisma/client").$Enums.Role;
    };
}
export {};
