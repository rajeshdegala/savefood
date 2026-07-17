import { IQueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminUsersQuery } from './get-admin-users.query';
export declare class GetAdminUsersQueryHandler implements IQueryHandler<GetAdminUsersQuery> {
    private readonly adminRepository;
    constructor(adminRepository: AdminRepository);
    execute({ search }: GetAdminUsersQuery): Promise<object[]>;
}
