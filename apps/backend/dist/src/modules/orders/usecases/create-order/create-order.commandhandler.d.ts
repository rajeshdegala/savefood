import { EventBus, ICommandHandler } from '@nestjs/cqrs';
import { OrdersRepository } from '../../repositories/orders.repository';
import { CreateOrderCommand } from './create-order.command';
import type { CreateOrderResult } from './create-order.result';
export declare class CreateOrderCommandHandler implements ICommandHandler<CreateOrderCommand, CreateOrderResult> {
    private readonly ordersRepository;
    private readonly eventBus;
    constructor(ordersRepository: OrdersRepository, eventBus: EventBus);
    execute({ userId, dealId, quantity }: CreateOrderCommand): Promise<CreateOrderResult>;
}
