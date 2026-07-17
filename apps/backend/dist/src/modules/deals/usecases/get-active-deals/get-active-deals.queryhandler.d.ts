import { IQueryHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { GetActiveDealsQuery } from './get-active-deals.query';
import type { GetActiveDealsResult } from './get-active-deals.result';
export declare class GetActiveDealsQueryHandler implements IQueryHandler<GetActiveDealsQuery, GetActiveDealsResult> {
    private readonly dealsRepository;
    constructor(dealsRepository: DealsRepository);
    execute(): Promise<GetActiveDealsResult>;
}
