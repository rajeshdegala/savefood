import { QueryBus } from '@nestjs/cqrs';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import type { GetUserDashboardResult } from './get-user-dashboard.result';
export declare class GetUserDashboardController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getDashboard(user: RequestUser): Promise<GetUserDashboardResult>;
}
