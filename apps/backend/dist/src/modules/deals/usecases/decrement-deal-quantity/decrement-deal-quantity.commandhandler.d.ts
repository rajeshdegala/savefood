import { ICommandHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { DecrementDealQuantityCommand } from './decrement-deal-quantity.command';
export declare class DecrementDealQuantityCommandHandler implements ICommandHandler<DecrementDealQuantityCommand> {
    private readonly dealsRepository;
    constructor(dealsRepository: DealsRepository);
    execute({ dealId, quantity }: DecrementDealQuantityCommand): import("@prisma/client").Prisma.Prisma__DealClient<{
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
