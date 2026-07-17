import { IQueryHandler } from '@nestjs/cqrs';
import { UsersRepository } from '../../repositories/users.repository';
import { GetUserDashboardQuery } from './get-user-dashboard.query';
import type { GetUserDashboardResult } from './get-user-dashboard.result';
export declare class GetUserDashboardQueryHandler implements IQueryHandler<GetUserDashboardQuery, GetUserDashboardResult> {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    execute({ userId }: GetUserDashboardQuery): Promise<GetUserDashboardResult>;
}
