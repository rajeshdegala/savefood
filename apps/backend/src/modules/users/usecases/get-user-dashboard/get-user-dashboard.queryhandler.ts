import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { UsersRepository } from '../../repositories/users.repository';
import { GetUserDashboardQuery } from './get-user-dashboard.query';
import type { GetUserDashboardResult } from './get-user-dashboard.result';

@QueryHandler(GetUserDashboardQuery)
export class GetUserDashboardQueryHandler
  implements IQueryHandler<GetUserDashboardQuery, GetUserDashboardResult>
{
  constructor(private readonly usersRepository: UsersRepository) {}

  execute({ userId }: GetUserDashboardQuery): Promise<GetUserDashboardResult> {
    return this.usersRepository.getDashboard(userId);
  }
}
