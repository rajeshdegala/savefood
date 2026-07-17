import { DealCategory } from '@prisma/client';
export declare class CreateDealRequest {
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
}
