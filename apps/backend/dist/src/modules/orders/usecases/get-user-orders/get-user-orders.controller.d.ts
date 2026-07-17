import { QueryBus } from '@nestjs/cqrs';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import type { GetUserOrdersResult } from './get-user-orders.result';
export declare class GetUserOrdersController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getMine(user: RequestUser): Promise<GetUserOrdersResult[]>;
}
