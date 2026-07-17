import { QueryBus } from '@nestjs/cqrs';
import { DealStatus } from '@prisma/client';
export declare class GetAdminDealsController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getDeals(status?: DealStatus): Promise<object[]>;
}
