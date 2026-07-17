import { Role } from '@prisma/client';
export interface UserProfile {
    id: string;
    phone: string;
    role: Role;
    createdAt: Date;
    customer: {
        name: string;
    } | null;
    restaurant: {
        id: string;
        name: string;
    } | null;
}
