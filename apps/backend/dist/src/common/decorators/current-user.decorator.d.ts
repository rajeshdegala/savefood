import { Role } from '@prisma/client';
export type RequestUser = {
    userId: string;
    role: Role;
};
export declare const CurrentUser: (...dataOrPipes: unknown[]) => ParameterDecorator;
