import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminOrdersQuery } from './get-admin-orders.query';

@QueryHandler(GetAdminOrdersQuery)
export class GetAdminOrdersQueryHandler implements IQueryHandler<GetAdminOrdersQuery> {
  constructor(private readonly adminRepository: AdminRepository) {}

  execute(): Promise<object[]> {
    return this.adminRepository.getOrders();
  }
}
