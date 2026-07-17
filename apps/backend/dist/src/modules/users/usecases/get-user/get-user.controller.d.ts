import { QueryBus } from '@nestjs/cqrs';
import type { GetUserResult } from './get-user.result';
export declare class GetUserController {
    private readonly queryBus;
    constructor(queryBus: QueryBus);
    getById(id: string): Promise<GetUserResult>;
}
