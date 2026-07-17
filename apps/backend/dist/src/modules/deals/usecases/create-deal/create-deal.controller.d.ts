import { CommandBus } from '@nestjs/cqrs';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import { CreateDealRequest } from './create-deal.request';
import type { CreateDealResult } from './create-deal.result';
export declare class CreateDealController {
    private readonly commandBus;
    constructor(commandBus: CommandBus);
    create(req: CreateDealRequest, user: RequestUser): Promise<CreateDealResult>;
}
