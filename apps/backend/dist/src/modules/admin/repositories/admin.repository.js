"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../database/prisma.service");
let AdminRepository = class AdminRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getStats() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const [totalUsers, totalPartners, activeDeals, ordersToday, revenueToday] = await Promise.all([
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
    getUsers(search) {
        const where = search
            ? {
                role: 'USER',
                OR: [
                    { phone: { contains: search } },
                    { customer: { name: { contains: search, mode: 'insensitive' } } },
                ],
            }
            : { role: 'USER' };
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
    getPartners(search) {
        const where = search
            ? {
                role: 'RESTAURANT',
                OR: [
                    { phone: { contains: search } },
                    { restaurant: { name: { contains: search, mode: 'insensitive' } } },
                ],
            }
            : { role: 'RESTAURANT' };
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
    getDeals(status) {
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
    updateDealStatus(id, status) {
        return this.prisma.deal.update({ where: { id }, data: { status } });
    }
};
exports.AdminRepository = AdminRepository;
exports.AdminRepository = AdminRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AdminRepository);
//# sourceMappingURL=admin.repository.js.map