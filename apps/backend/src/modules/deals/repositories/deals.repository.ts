import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';

@Injectable()
export class DealsRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: {
    title: string;
    description?: string;
    contactPhone?: string;
    address?: string;
    imageUrl?: string;
    category?: import('@prisma/client').DealCategory;
    quantity: number;
    price: number;
    originalPrice?: number;
    expiresAt: Date;
    restaurantId: string;
  }) {
    return this.prisma.deal.create({ data });
  }

  findById(id: string) {
    return this.prisma.deal.findUnique({ where: { id } });
  }

  findByRestaurantId(restaurantId: string) {
    return this.prisma.deal.findMany({
      where: { restaurantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  findAllActive() {
    return this.prisma.deal.findMany({
      where: {
        status: 'ACTIVE',
        expiresAt: { gt: new Date() },
        quantity: { gt: 0 },
      },
      include: { restaurant: { select: { id: true, name: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  findRestaurantByOwnerId(ownerId: string) {
    return this.prisma.restaurant.findUnique({ where: { ownerId } });
  }

  decrementQuantity(dealId: string, quantity: number) {
    return this.prisma.deal.update({
      where: { id: dealId },
      data: { quantity: { decrement: quantity } },
    });
  }
}
