import { Controller, Get, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../../common/guards/roles.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { GetAdminStatsQuery } from './get-admin-stats.query';

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles('ADMIN')
export class GetAdminStatsController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('stats')
  getStats(): Promise<object> {
    return this.queryBus.execute(new GetAdminStatsQuery());
  }
}
