import { QueryBus } from '@nestjs/cqrs';
export declare class GetAdminPaymentsController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getPayments(): Promise<object[]>;
}
