import { IQueryHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { GetDealQuery } from './get-deal.query';
import type { GetDealResult } from './get-deal.result';
export declare class GetDealQueryHandler implements IQueryHandler<GetDealQuery, GetDealResult> {
    private readonly dealsRepository;
    constructor(dealsRepository: DealsRepository);
    execute({ dealId }: GetDealQuery): Promise<GetDealResult>;
}
