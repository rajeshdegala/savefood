import { Controller, Get, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../../common/guards/roles.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { GetAdminOrdersQuery } from './get-admin-orders.query';

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles('ADMIN')
export class GetAdminOrdersController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('orders')
  getOrders(): Promise<object[]> {
    return this.queryBus.execute(new GetAdminOrdersQuery());
  }
}
