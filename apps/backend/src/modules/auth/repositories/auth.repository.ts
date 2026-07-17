import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../../../database/prisma.service';

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByPhone(phone: string) {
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

  createUser(data: { phone: string; passwordHash: string; name: string }) {
    return this.prisma.user.create({
      data: {
        phone: data.phone,
        passwordHash: data.passwordHash,
        role: Role.USER,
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

  createPartner(data: { phone: string; passwordHash: string; restaurantName: string }) {
    return this.prisma.user.create({
      data: {
        phone: data.phone,
        passwordHash: data.passwordHash,
        role: Role.RESTAURANT,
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
}
