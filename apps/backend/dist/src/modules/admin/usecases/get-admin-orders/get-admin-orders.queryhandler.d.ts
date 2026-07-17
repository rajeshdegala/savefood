import { IQueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminOrdersQuery } from './get-admin-orders.query';
export declare class GetAdminOrdersQueryHandler implements IQueryHandler<GetAdminOrdersQuery> {
    private readonly adminRepository;
    constructor(adminRepository: AdminRepository);
    execute(): Promise<object[]>;
}
