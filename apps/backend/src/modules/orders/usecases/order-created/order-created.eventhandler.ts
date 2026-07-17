import { CommandBus, EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { DecrementDealQuantityCommand } from '../../../deals/usecases/decrement-deal-quantity/decrement-deal-quantity.command';
import { OrderCreatedEvent } from './order-created.event';

@EventsHandler(OrderCreatedEvent)
export class OrderCreatedEventHandler implements IEventHandler<OrderCreatedEvent> {
  constructor(private readonly commandBus: CommandBus) {}

  handle({ dealId, quantity }: OrderCreatedEvent) {
    return this.commandBus.execute(new DecrementDealQuantityCommand(dealId, quantity));
  }
}
