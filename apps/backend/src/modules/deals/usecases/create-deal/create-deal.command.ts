import { DealCategory } from '@prisma/client';
import type { CreateDealCommandSchema } from './create-deal.command.schema';

export class CreateDealCommand implements CreateDealCommandSchema {
  constructor(
    public readonly title: string,
    public readonly quantity: number,
    public readonly price: number,
    public readonly expiresAt: string,
    public readonly ownerId: string,
    public readonly description?: string,
    public readonly contactPhone?: string,
    public readonly address?: string,
    public readonly imageUrl?: string,
    public readonly category?: DealCategory,
    public readonly originalPrice?: number,
  ) {}
}
