import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminStatsQuery } from './get-admin-stats.query';

@QueryHandler(GetAdminStatsQuery)
export class GetAdminStatsQueryHandler implements IQueryHandler<GetAdminStatsQuery> {
  constructor(private readonly adminRepository: AdminRepository) {}

  execute(): Promise<object> {
    return this.adminRepository.getStats();
  }
}
