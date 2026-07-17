import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { UsersRepository } from '../../repositories/users.repository';
import { GetUserQuery } from './get-user.query';
import { UserNotFoundException } from './get-user.exception';
import type { GetUserResult } from './get-user.result';

@QueryHandler(GetUserQuery)
export class GetUserQueryHandler implements IQueryHandler<GetUserQuery, GetUserResult> {
  constructor(private readonly usersRepository: UsersRepository) {}

  async execute({ userId }: GetUserQuery): Promise<GetUserResult> {
    const user = await this.usersRepository.findById(userId);
    if (!user) throw new UserNotFoundException();
    return user;
  }
}
