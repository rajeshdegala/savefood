import { Role } from '@prisma/client';
export interface AuthUser {
    id: string;
    phone: string;
    role: Role;
    name: string | null;
    restaurantId?: string;
}
export interface AuthResult {
    accessToken: string;
    user: AuthUser;
}
