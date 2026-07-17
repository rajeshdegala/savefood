import { PrismaService } from '../../../database/prisma.service';
export declare class OrdersRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findDealById(dealId: string): import("@prisma/client").Prisma.Prisma__DealClient<{
        id: string;
        quantity: number;
        status: import("@prisma/client").$Enums.DealStatus;
        price: number;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    createOrder(data: {
        userId: string;
        dealId: string;
        quantity: number;
        amount: number;
    }): import("@prisma/client").Prisma.Prisma__OrderClient<{
        id: string;
        createdAt: Date;
        userId: string;
        dealId: string;
        quantity: number;
        amount: number;
        status: import("@prisma/client").$Enums.OrderStatus;
        pickupCode: string | null;
        pickupAt: Date | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findByUserId(userId: string): import("@prisma/client").Prisma.PrismaPromise<{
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
    }[]>;
}
