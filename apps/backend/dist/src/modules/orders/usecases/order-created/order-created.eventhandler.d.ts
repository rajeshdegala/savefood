import { CommandBus, IEventHandler } from '@nestjs/cqrs';
import { OrderCreatedEvent } from './order-created.event';
export declare class OrderCreatedEventHandler implements IEventHandler<OrderCreatedEvent> {
    private readonly commandBus;
    constructor(commandBus: CommandBus);
    handle({ dealId, quantity }: OrderCreatedEvent): Promise<any>;
}
