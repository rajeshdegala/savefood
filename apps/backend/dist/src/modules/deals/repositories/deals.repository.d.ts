import { PrismaService } from '../../../database/prisma.service';
export declare class DealsRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    }): import("@prisma/client").Prisma.Prisma__DealClient<{
        id: string;
        createdAt: Date;
        quantity: number;
        status: import("@prisma/client").$Enums.DealStatus;
        title: string;
        description: string | null;
        contactPhone: string | null;
        address: string | null;
        imageUrl: string | null;
        category: import("@prisma/client").$Enums.DealCategory;
        price: number;
        originalPrice: number | null;
        expiresAt: Date;
        restaurantId: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findById(id: string): import("@prisma/client").Prisma.Prisma__DealClient<{
        id: string;
        createdAt: Date;
        quantity: number;
        status: import("@prisma/client").$Enums.DealStatus;
        title: string;
        description: string | null;
        contactPhone: string | null;
        address: string | null;
        imageUrl: string | null;
        category: import("@prisma/client").$Enums.DealCategory;
        price: number;
        originalPrice: number | null;
        expiresAt: Date;
        restaurantId: string;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findByRestaurantId(restaurantId: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        quantity: number;
        status: import("@prisma/client").$Enums.DealStatus;
        title: string;
        description: string | null;
        contactPhone: string | null;
        address: string | null;
        imageUrl: string | null;
        category: import("@prisma/client").$Enums.DealCategory;
        price: number;
        originalPrice: number | null;
        expiresAt: Date;
        restaurantId: string;
    }[]>;
    findAllActive(): import("@prisma/client").Prisma.PrismaPromise<({
        restaurant: {
            id: string;
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        quantity: number;
        status: import("@prisma/client").$Enums.DealStatus;
        title: string;
        description: string | null;
        contactPhone: string | null;
        address: string | null;
        imageUrl: string | null;
        category: import("@prisma/client").$Enums.DealCategory;
        price: number;
        originalPrice: number | null;
        expiresAt: Date;
        restaurantId: string;
    })[]>;
    findRestaurantByOwnerId(ownerId: string): import("@prisma/client").Prisma.Prisma__RestaurantClient<{
        id: string;
        createdAt: Date;
        name: string;
        ownerId: string;
    } | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    decrementQuantity(dealId: string, quantity: number): import("@prisma/client").Prisma.Prisma__DealClient<{
        id: string;
        createdAt: Date;
        quantity: number;
        status: import("@prisma/client").$Enums.DealStatus;
        title: string;
        description: string | null;
        contactPhone: string | null;
        address: string | null;
        imageUrl: string | null;
        category: import("@prisma/client").$Enums.DealCategory;
        price: number;
        originalPrice: number | null;
        expiresAt: Date;
        restaurantId: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
