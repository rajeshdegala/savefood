import { CommandBus } from '@nestjs/cqrs';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import { CreateOrderRequest } from './create-order.request';
import type { CreateOrderResult } from './create-order.result';
export declare class CreateOrderController {
    private readonly commandBus;
    constructor(commandBus: CommandBus);
    create(user: RequestUser, req: CreateOrderRequest): Promise<CreateOrderResult>;
}
