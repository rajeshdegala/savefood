import { Role } from '@prisma/client';
export interface RegisterPartnerResult {
    accessToken: string;
    user: {
        id: string;
        phone: string;
        role: Role;
        name: string | null;
        restaurantId: string | null;
    };
}
