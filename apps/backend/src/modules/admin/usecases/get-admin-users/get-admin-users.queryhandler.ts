import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminUsersQuery } from './get-admin-users.query';

@QueryHandler(GetAdminUsersQuery)
export class GetAdminUsersQueryHandler implements IQueryHandler<GetAdminUsersQuery> {
  constructor(private readonly adminRepository: AdminRepository) {}

  execute({ search }: GetAdminUsersQuery): Promise<object[]> {
    return this.adminRepository.getUsers(search);
  }
}
