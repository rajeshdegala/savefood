import { IQueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminPaymentsQuery } from './get-admin-payments.query';
export declare class GetAdminPaymentsQueryHandler implements IQueryHandler<GetAdminPaymentsQuery> {
    private readonly adminRepository;
    constructor(adminRepository: AdminRepository);
    execute(): Promise<object[]>;
}
