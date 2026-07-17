import { IQueryHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { GetAdminStatsQuery } from './get-admin-stats.query';
export declare class GetAdminStatsQueryHandler implements IQueryHandler<GetAdminStatsQuery> {
    private readonly adminRepository;
    constructor(adminRepository: AdminRepository);
    execute(): Promise<object>;
}
