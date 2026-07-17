import { Controller, Get, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../../common/guards/roles.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { GetAdminPaymentsQuery } from './get-admin-payments.query';

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles('ADMIN')
export class GetAdminPaymentsController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('payments')
  getPayments(): Promise<object[]> {
    return this.queryBus.execute(new GetAdminPaymentsQuery());
  }
}
