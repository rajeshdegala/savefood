import { IQueryHandler } from '@nestjs/cqrs';
import { UsersRepository } from '../../repositories/users.repository';
import { GetUserQuery } from './get-user.query';
import type { GetUserResult } from './get-user.result';
export declare class GetUserQueryHandler implements IQueryHandler<GetUserQuery, GetUserResult> {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    execute({ userId }: GetUserQuery): Promise<GetUserResult>;
}
