import { QueryBus } from '@nestjs/cqrs';
export declare class GetAdminPartnersController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getPartners(search?: string): Promise<object[]>;
}
