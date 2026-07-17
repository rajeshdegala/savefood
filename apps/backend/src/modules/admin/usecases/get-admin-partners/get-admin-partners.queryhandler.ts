import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminPartnersQuery } from './get-admin-partners.query';

@QueryHandler(GetAdminPartnersQuery)
export class GetAdminPartnersQueryHandler implements IQueryHandler<GetAdminPartnersQuery> {
  constructor(private readonly adminRepository: AdminRepository) {}

  execute({ search }: GetAdminPartnersQuery): Promise<object[]> {
    return this.adminRepository.getPartners(search);
  }
}
