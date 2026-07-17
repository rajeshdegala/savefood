import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { GetUserQuery } from './get-user.query';
import type { GetUserResult } from './get-user.result';

@Controller('users')
@UseGuards(JwtGuard)
export class GetUserController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get(':id')
  getById(@Param('id') id: string): Promise<GetUserResult> {
    return this.queryBus.execute(new GetUserQuery(id));
  }
}
