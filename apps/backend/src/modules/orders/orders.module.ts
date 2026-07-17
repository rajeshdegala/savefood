import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { OrdersRepository } from './repositories/orders.repository';
import { CreateOrderController } from './usecases/create-order/create-order.controller';
import { CreateOrderCommandHandler } from './usecases/create-order/create-order.commandhandler';
import { GetUserOrdersController } from './usecases/get-user-orders/get-user-orders.controller';
import { GetUserOrdersQueryHandler } from './usecases/get-user-orders/get-user-orders.queryhandler';
import { OrderCreatedEventHandler } from './usecases/order-created/order-created.eventhandler';

const CommandHandlers = [CreateOrderCommandHandler];
const QueryHandlers = [GetUserOrdersQueryHandler];
const EventHandlers = [OrderCreatedEventHandler];

@Module({
  imports: [CqrsModule],
  controllers: [CreateOrderController, GetUserOrdersController],
  providers: [...CommandHandlers, ...QueryHandlers, ...EventHandlers, OrdersRepository],
})
export class OrdersModule {}
