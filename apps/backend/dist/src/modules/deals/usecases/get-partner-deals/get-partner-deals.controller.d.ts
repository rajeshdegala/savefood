import { QueryBus } from '@nestjs/cqrs';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import type { GetPartnerDealsResult } from './get-partner-deals.result';
export declare class GetPartnerDealsController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getMyDeals(user: RequestUser): Promise<GetPartnerDealsResult>;
}
