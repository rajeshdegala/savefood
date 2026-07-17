import { IQueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminPartnersQuery } from './get-admin-partners.query';
export declare class GetAdminPartnersQueryHandler implements IQueryHandler<GetAdminPartnersQuery> {
    private readonly adminRepository;
    constructor(adminRepository: AdminRepository);
    execute({ search }: GetAdminPartnersQuery): Promise<object[]>;
}
