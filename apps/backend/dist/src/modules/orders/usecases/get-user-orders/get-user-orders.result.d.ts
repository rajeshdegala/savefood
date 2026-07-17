import { OrderStatus } from '@prisma/client';
export interface GetUserOrdersResult {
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
}
