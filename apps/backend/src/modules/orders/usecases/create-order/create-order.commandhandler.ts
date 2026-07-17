import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { OrdersRepository } from '../../repositories/orders.repository';
import { CreateOrderCommand } from './create-order.command';
import { DealNotAvailableException } from './create-order.exception';
import { OrderCreatedEvent } from '../order-created/order-created.event';
import type { CreateOrderResult } from './create-order.result';

@CommandHandler(CreateOrderCommand)
export class CreateOrderCommandHandler
  implements ICommandHandler<CreateOrderCommand, CreateOrderResult>
{
  constructor(
    private readonly ordersRepository: OrdersRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute({ userId, dealId, quantity }: CreateOrderCommand): Promise<CreateOrderResult> {
    const deal = await this.ordersRepository.findDealById(dealId);
    if (!deal) throw new DealNotAvailableException('Deal not found');
    if (deal.status !== 'ACTIVE') throw new DealNotAvailableException('Deal not active');
    if (deal.quantity < quantity) throw new DealNotAvailableException('Insufficient quantity');

    const order = await this.ordersRepository.createOrder({
      userId,
      dealId: deal.id,
      quantity,
      amount: deal.price * quantity,
    });

    this.eventBus.publish(new OrderCreatedEvent(order.id, userId, deal.id, quantity));

    return order;
  }
}
