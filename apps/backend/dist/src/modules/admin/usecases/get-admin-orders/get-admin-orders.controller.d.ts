import { QueryBus } from '@nestjs/cqrs';
export declare class GetAdminOrdersController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getOrders(): Promise<object[]>;
}
