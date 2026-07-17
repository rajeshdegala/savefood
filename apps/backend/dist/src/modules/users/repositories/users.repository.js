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
exports.UsersRepository = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../../database/prisma.service");
let UsersRepository = class UsersRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findById(id) {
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
    async getDashboard(userId) {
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
        const pickupsCount = orders.filter((o) => o.status === client_1.OrderStatus.PICKED_UP).length;
        return {
            profile,
            stats: { ordersCount: orders.length, totalSpent, pickupsCount },
            recentOrders: orders,
        };
    }
};
exports.UsersRepository = UsersRepository;
exports.UsersRepository = UsersRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersRepository);
//# sourceMappingURL=users.repository.js.map