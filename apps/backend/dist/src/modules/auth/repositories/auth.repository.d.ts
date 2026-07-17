import { PrismaService } from '../../../database/prisma.service';
export declare class AuthRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findByPhone(phone: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        restaurant: {
            id: string;
            name: string;
        } | null;
        id: string;
        phone: string;
        passwordHash: string;
        role: import("@prisma/client").$Enums.Role;
        customer: {
            name: string;
        } | null;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    createUser(data: {
        phone: string;
        passwordHash: string;
        name: string;
    }): import("@prisma/client").Prisma.Prisma__UserClient<{
        id: string;
        phone: string;
        role: import("@prisma/client").$Enums.Role;
        customer: {
            name: string;
        } | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    createPartner(data: {
        phone: string;
        passwordHash: string;
        restaurantName: string;
    }): import("@prisma/client").Prisma.Prisma__UserClient<{
        restaurant: {
            id: string;
            name: string;
        } | null;
        id: string;
        phone: string;
        role: import("@prisma/client").$Enums.Role;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
