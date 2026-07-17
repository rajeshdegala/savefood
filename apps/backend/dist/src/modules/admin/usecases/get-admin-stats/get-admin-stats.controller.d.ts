import { QueryBus } from '@nestjs/cqrs';
export declare class GetAdminStatsController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getStats(): Promise<object>;
}
