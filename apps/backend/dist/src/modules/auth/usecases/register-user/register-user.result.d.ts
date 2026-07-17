import { Role } from '@prisma/client';
export interface RegisterUserResult {
    accessToken: string;
    user: {
        id: string;
        phone: string;
        role: Role;
        name: string | null;
    };
}
