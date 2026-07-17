import { PrismaService } from '../../../database/prisma.service';
export declare class UsersRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        restaurant: {
            id: string;
            name: string;
        } | null;
        id: string;
        phone: string;
        role: import("@prisma/client").$Enums.Role;
        createdAt: Date;
        customer: {
            name: string;
        } | null;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    getDashboard(userId: string): Promise<{
        profile: {
            name: string;
        } | null;
        stats: {
            ordersCount: number;
            totalSpent: number;
            pickupsCount: number;
        };
        recentOrders: {
            deal: {
                restaurant: {
                    name: string;
                };
                title: string;
                price: number;
            };
            id: string;
            createdAt: Date;
            quantity: number;
            amount: number;
            status: import("@prisma/client").$Enums.OrderStatus;
            pickupCode: string | null;
        }[];
    }>;
}
