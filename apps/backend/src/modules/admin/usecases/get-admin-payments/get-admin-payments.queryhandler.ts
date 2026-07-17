import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminPaymentsQuery } from './get-admin-payments.query';

@QueryHandler(GetAdminPaymentsQuery)
export class GetAdminPaymentsQueryHandler implements IQueryHandler<GetAdminPaymentsQuery> {
  constructor(private readonly adminRepository: AdminRepository) {}

  execute(): Promise<object[]> {
    return this.adminRepository.getPayments();
  }
}
