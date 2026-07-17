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
exports.AuthRepository = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../../database/prisma.service");
let AuthRepository = class AuthRepository {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findByPhone(phone) {
        return this.prisma.user.findUnique({
            where: { phone },
            select: {
                id: true,
                phone: true,
                role: true,
                passwordHash: true,
                customer: { select: { name: true } },
                restaurant: { select: { id: true, name: true } },
            },
        });
    }
    createUser(data) {
        return this.prisma.user.create({
            data: {
                phone: data.phone,
                passwordHash: data.passwordHash,
                role: client_1.Role.USER,
                customer: { create: { name: data.name } },
            },
            select: {
                id: true,
                phone: true,
                role: true,
                customer: { select: { name: true } },
            },
        });
    }
    createPartner(data) {
        return this.prisma.user.create({
            data: {
                phone: data.phone,
                passwordHash: data.passwordHash,
                role: client_1.Role.RESTAURANT,
                restaurant: { create: { name: data.restaurantName } },
            },
            select: {
                id: true,
                phone: true,
                role: true,
                restaurant: { select: { id: true, name: true } },
            },
        });
    }
};
exports.AuthRepository = AuthRepository;
exports.AuthRepository = AuthRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AuthRepository);
//# sourceMappingURL=auth.repository.js.map