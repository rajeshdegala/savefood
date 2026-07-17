import { DealCategory, DealStatus } from '@prisma/client';
export interface ActiveDealResultItem {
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
    restaurant: {
        id: string;
        name: string;
    };
    createdAt: Date;
}
export type GetActiveDealsResult = ActiveDealResultItem[];
