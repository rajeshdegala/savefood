import { OrderStatus } from '@prisma/client';
export interface Order {
    id: string;
    userId: string;
    dealId: string;
    quantity: number;
    amount: number;
    status: OrderStatus;
    pickupCode: string | null;
    createdAt: Date;
}
