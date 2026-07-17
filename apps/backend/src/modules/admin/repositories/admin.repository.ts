import { Injectable } from '@nestjs/common';
import { DealStatus } from '@prisma/client';
import { PrismaService } from '../../../database/prisma.service';

@Injectable()
export class AdminRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getStats() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [totalUsers, totalPartners, activeDeals, ordersToday, revenueToday] =
      await Promise.all([
        this.prisma.user.count({ where: { role: 'USER' } }),
        this.prisma.user.count({ where: { role: 'RESTAURANT' } }),
        this.prisma.deal.count({ where: { status: 'ACTIVE' } }),
        this.prisma.order.count({ where: { createdAt: { gte: today } } }),
        this.prisma.order.aggregate({
          where: { createdAt: { gte: today } },
          _sum: { amount: true },
        }),
      ]);

    return {
      totalUsers,
      totalPartners,
      activeDeals,
      ordersToday,
      revenueToday: revenueToday._sum.amount ?? 0,
    };
  }

  getUsers(search?: string) {
    const where = search
      ? {
          role: 'USER' as const,
          OR: [
            { phone: { contains: search } },
            { customer: { name: { contains: search, mode: 'insensitive' as const } } },
          ],
        }
      : { role: 'USER' as const };

    return this.prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 100,
      select: {
        id: true,
        phone: true,
        role: true,
        createdAt: true,
        customer: { select: { name: true } },
        _count: { select: { orders: true } },
      },
    });
  }

  getPartners(search?: string) {
    const where = search
      ? {
          role: 'RESTAURANT' as const,
          OR: [
            { phone: { contains: search } },
            { restaurant: { name: { contains: search, mode: 'insensitive' as const } } },
          ],
        }
      : { role: 'RESTAURANT' as const };

    return this.prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 100,
      select: {
        id: true,
        phone: true,
        createdAt: true,
        restaurant: {
          select: {
            id: true,
            name: true,
            _count: { select: { deals: true } },
          },
        },
      },
    });
  }

  getDeals(status?: DealStatus) {
    return this.prisma.deal.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 100,
      select: {
        id: true,
        title: true,
        category: true,
        price: true,
        quantity: true,
        status: true,
        expiresAt: true,
        createdAt: true,
        restaurant: { select: { name: true } },
        _count: { select: { orders: true } },
      },
    });
  }

  getOrders() {
    return this.prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      select: {
        id: true,
        quantity: true,
        amount: true,
        status: true,
        pickupCode: true,
        createdAt: true,
        user: { select: { phone: true } },
        deal: {
          select: {
            title: true,
            restaurant: { select: { name: true } },
          },
        },
      },
    });
  }

  getPayments() {
    return this.prisma.payment.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      select: {
        id: true,
        provider: true,
        providerRef: true,
        status: true,
        createdAt: true,
        order: {
          select: {
            id: true,
            amount: true,
            user: { select: { phone: true } },
            deal: { select: { title: true } },
          },
        },
      },
    });
  }

  updateDealStatus(id: string, status: DealStatus) {
    return this.prisma.deal.update({ where: { id }, data: { status } });
  }
}
