import { DealCategory } from '@prisma/client';
export interface CreateDealCommandSchema {
    title: string;
    description?: string;
    contactPhone?: string;
    address?: string;
    imageUrl?: string;
    category?: DealCategory;
    quantity: number;
    price: number;
    originalPrice?: number;
    expiresAt: string;
    ownerId: string;
}
