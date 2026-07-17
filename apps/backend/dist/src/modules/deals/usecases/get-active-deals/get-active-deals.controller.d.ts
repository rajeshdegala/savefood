import { QueryBus } from '@nestjs/cqrs';
import type { GetActiveDealsResult } from './get-active-deals.result';
export declare class GetActiveDealsController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getAll(): Promise<GetActiveDealsResult>;
}
