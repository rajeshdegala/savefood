import { Injectable } from '@nestjs/common';
import { OrderStatus } from '@prisma/client';
import { PrismaService } from '../../../database/prisma.service';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        phone: true,
        role: true,
        createdAt: true,
        customer: { select: { name: true } },
        restaurant: { select: { id: true, name: true } },
      },
    });
  }

  async getDashboard(userId: string) {
    const [orders, profile] = await Promise.all([
      this.prisma.order.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 10,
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
      }),
      this.prisma.customerProfile.findUnique({
        where: { userId },
        select: { name: true },
      }),
    ]);

    const totalSpent = orders.reduce((sum, o) => sum + o.amount, 0);
    const pickupsCount = orders.filter((o) => o.status === OrderStatus.PICKED_UP).length;

    return {
      profile,
      stats: { ordersCount: orders.length, totalSpent, pickupsCount },
      recentOrders: orders,
    };
  }
}
