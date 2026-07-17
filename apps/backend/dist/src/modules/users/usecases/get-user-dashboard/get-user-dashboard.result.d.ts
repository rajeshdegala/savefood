import { OrderStatus } from '@prisma/client';
export interface GetUserDashboardResult {
    profile: {
        name: string;
    } | null;
    stats: {
        ordersCount: number;
        totalSpent: number;
        pickupsCount: number;
    };
    recentOrders: {
        id: string;
        amount: number;
        quantity: number;
        status: OrderStatus;
        pickupCode: string | null;
        createdAt: Date;
        deal: {
            title: string;
            price: number;
            restaurant: {
                name: string;
            };
        };
    }[];
}
