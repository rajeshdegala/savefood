import { IQueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminDealsQuery } from './get-admin-deals.query';
export declare class GetAdminDealsQueryHandler implements IQueryHandler<GetAdminDealsQuery> {
    private readonly adminRepository;
    constructor(adminRepository: AdminRepository);
    execute({ status }: GetAdminDealsQuery): Promise<object[]>;
}
