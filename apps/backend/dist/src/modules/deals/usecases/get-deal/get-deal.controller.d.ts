import { QueryBus } from '@nestjs/cqrs';
import type { GetDealResult } from './get-deal.result';
export declare class GetDealController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getById(id: string): Promise<GetDealResult>;
}
