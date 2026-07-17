import { QueryBus } from '@nestjs/cqrs';
export declare class GetAdminUsersController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getUsers(search?: string): Promise<object[]>;
}
