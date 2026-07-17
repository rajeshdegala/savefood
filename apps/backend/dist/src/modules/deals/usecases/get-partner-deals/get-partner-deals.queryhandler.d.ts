import { IQueryHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { GetPartnerDealsQuery } from './get-partner-deals.query';
import type { GetPartnerDealsResult } from './get-partner-deals.result';
export declare class GetPartnerDealsQueryHandler implements IQueryHandler<GetPartnerDealsQuery, GetPartnerDealsResult> {
    private readonly dealsRepository;
    constructor(dealsRepository: DealsRepository);
    execute({ ownerId }: GetPartnerDealsQuery): Promise<GetPartnerDealsResult>;
}
