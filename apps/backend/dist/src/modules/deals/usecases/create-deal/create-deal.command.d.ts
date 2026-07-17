import { DealCategory } from '@prisma/client';
import type { CreateDealCommandSchema } from './create-deal.command.schema';
export declare class CreateDealCommand implements CreateDealCommandSchema {
    readonly title: string;
    readonly quantity: number;
    readonly price: number;
    readonly expiresAt: string;
    readonly ownerId: string;
    readonly description?: string | undefined;
    readonly contactPhone?: string | undefined;
    readonly address?: string | undefined;
    readonly imageUrl?: string | undefined;
    readonly category?: DealCategory | undefined;
    readonly originalPrice?: number | undefined;
    constructor(title: string, quantity: number, price: number, expiresAt: string, ownerId: string, description?: string | undefined, contactPhone?: string | undefined, address?: string | undefined, imageUrl?: string | undefined, category?: DealCategory | undefined, originalPrice?: number | undefined);
}
