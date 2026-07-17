import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminDealsQuery } from './get-admin-deals.query';

@QueryHandler(GetAdminDealsQuery)
export class GetAdminDealsQueryHandler implements IQueryHandler<GetAdminDealsQuery> {
  constructor(private readonly adminRepository: AdminRepository) {}

  execute({ status }: GetAdminDealsQuery): Promise<object[]> {
    return this.adminRepository.getDeals(status);
  }
}
