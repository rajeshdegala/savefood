import { DealStatus } from '@prisma/client';
export interface GetDealResult {
    id: string;
    title: string;
    quantity: number;
    price: number;
    expiresAt: Date;
    status: DealStatus;
    restaurantId: string;
    createdAt: Date;
}
