import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../../common/guards/roles.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { GetAdminUsersQuery } from './get-admin-users.query';

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles('ADMIN')
export class GetAdminUsersController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('users')
  getUsers(@Query('search') search?: string): Promise<object[]> {
    return this.queryBus.execute(new GetAdminUsersQuery(search));
  }
}
