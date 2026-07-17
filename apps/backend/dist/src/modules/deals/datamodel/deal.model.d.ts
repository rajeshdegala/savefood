import { DealCategory, DealStatus } from '@prisma/client';
export interface Deal {
    id: string;
    title: string;
    description: string | null;
    contactPhone: string | null;
    imageUrl: string | null;
    category: DealCategory;
    quantity: number;
    price: number;
    originalPrice: number | null;
    expiresAt: Date;
    status: DealStatus;
    restaurantId: string;
    createdAt: Date;
}
