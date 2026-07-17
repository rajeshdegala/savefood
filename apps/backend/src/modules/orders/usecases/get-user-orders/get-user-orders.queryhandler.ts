import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { OrdersRepository } from '../../repositories/orders.repository';
import { GetUserOrdersQuery } from './get-user-orders.query';
import type { GetUserOrdersResult } from './get-user-orders.result';

@QueryHandler(GetUserOrdersQuery)
export class GetUserOrdersQueryHandler
  implements IQueryHandler<GetUserOrdersQuery, GetUserOrdersResult[]>
{
  constructor(private readonly ordersRepository: OrdersRepository) {}

  execute({ userId }: GetUserOrdersQuery): Promise<GetUserOrdersResult[]> {
    return this.ordersRepository.findByUserId(userId);
  }
}
