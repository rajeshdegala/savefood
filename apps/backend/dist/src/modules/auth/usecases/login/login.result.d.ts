import { Role } from '@prisma/client';
export interface LoginResult {
    accessToken: string;
    user: {
        id: string;
        phone: string;
        role: Role;
        name: string | null;
        restaurantId?: string;
    };
}
