import { IQueryHandler } from '@nestjs/cqrs';
import { OrdersRepository } from '../../repositories/orders.repository';
import { GetUserOrdersQuery } from './get-user-orders.query';
import type { GetUserOrdersResult } from './get-user-orders.result';
export declare class GetUserOrdersQueryHandler implements IQueryHandler<GetUserOrdersQuery, GetUserOrdersResult[]> {
    private readonly ordersRepository;
    constructor(ordersRepository: OrdersRepository);
    execute({ userId }: GetUserOrdersQuery): Promise<GetUserOrdersResult[]>;
}
