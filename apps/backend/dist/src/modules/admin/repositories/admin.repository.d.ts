import { DealStatus } from '@prisma/client';
import { PrismaService } from '../../../database/prisma.service';
export declare class AdminRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getStats(): Promise<{
        totalUsers: number;
        totalPartners: number;
        activeDeals: number;
        ordersToday: number;
        revenueToday: number;
    }>;
    getUsers(search?: string): import("@prisma/client").Prisma.PrismaPromise<{
        role: import("@prisma/client").$Enums.Role;
        _count: {
            orders: number;
        };
        id: string;
        phone: string;
        createdAt: Date;
        customer: {
            name: string;
        } | null;
    }[]>;
    getPartners(search?: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        phone: string;
        createdAt: Date;
        restaurant: {
            _count: {
                deals: number;
            };
            id: string;
            name: string;
        } | null;
    }[]>;
    getDeals(status?: DealStatus): import("@prisma/client").Prisma.PrismaPromise<{
        status: import("@prisma/client").$Enums.DealStatus;
        _count: {
            orders: number;
        };
        quantity: number;
        id: string;
        createdAt: Date;
        restaurant: {
            name: string;
        };
        title: string;
        category: import("@prisma/client").$Enums.DealCategory;
        price: number;
        expiresAt: Date;
    }[]>;
    getOrders(): import("@prisma/client").Prisma.PrismaPromise<{
        status: import("@prisma/client").$Enums.OrderStatus;
        amount: number;
        quantity: number;
        user: {
            phone: string;
        };
        id: string;
        createdAt: Date;
        deal: {
            restaurant: {
                name: string;
            };
            title: string;
        };
        pickupCode: string | null;
    }[]>;
    getPayments(): import("@prisma/client").Prisma.PrismaPromise<{
        status: import("@prisma/client").$Enums.PaymentStatus;
        id: string;
        createdAt: Date;
        order: {
            amount: number;
            user: {
                phone: string;
            };
            id: string;
            deal: {
                title: string;
            };
        };
        provider: "RAZORPAY";
        providerRef: string | null;
    }[]>;
    updateDealStatus(id: string, status: DealStatus): import("@prisma/client").Prisma.Prisma__DealClient<{
        status: import("@prisma/client").$Enums.DealStatus;
        description: string | null;
        quantity: number;
        id: string;
        createdAt: Date;
        title: string;
        contactPhone: string | null;
        address: string | null;
        imageUrl: string | null;
        category: import("@prisma/client").$Enums.DealCategory;
        price: number;
        originalPrice: number | null;
        expiresAt: Date;
        restaurantId: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
