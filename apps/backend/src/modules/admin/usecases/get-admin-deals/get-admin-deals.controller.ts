import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { DealStatus } from '@prisma/client';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../../common/guards/roles.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { GetAdminDealsQuery } from './get-admin-deals.query';

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles('ADMIN')
export class GetAdminDealsController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('deals')
  getDeals(@Query('status') status?: DealStatus): Promise<object[]> {
    return this.queryBus.execute(new GetAdminDealsQuery(status));
  }
}
