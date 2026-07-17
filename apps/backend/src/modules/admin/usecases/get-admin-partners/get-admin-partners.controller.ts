import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../../common/guards/roles.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { GetAdminPartnersQuery } from './get-admin-partners.query';

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles('ADMIN')
export class GetAdminPartnersController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('partners')
  getPartners(@Query('search') search?: string): Promise<object[]> {
    return this.queryBus.execute(new GetAdminPartnersQuery(search));
  }
}
