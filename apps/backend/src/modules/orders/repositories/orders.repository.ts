import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';

@Injectable()
export class OrdersRepository {
  constructor(private readonly prisma: PrismaService) {}

  findDealById(dealId: string) {
    return this.prisma.deal.findUnique({
      where: { id: dealId },
      select: { id: true, quantity: true, price: true, status: true },
    });
  }

  createOrder(data: { userId: string; dealId: string; quantity: number; amount: number }) {
    return this.prisma.order.create({ data });
  }

  findByUserId(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        amount: true,
        quantity: true,
        status: true,
        pickupCode: true,
        createdAt: true,
        deal: {
          select: {
            title: true,
            price: true,
            restaurant: { select: { name: true } },
          },
        },
      },
    });
  }
}
