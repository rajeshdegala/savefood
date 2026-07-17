import { Controller, Get, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import { GetUserOrdersQuery } from './get-user-orders.query';
import type { GetUserOrdersResult } from './get-user-orders.result';

@Controller('orders')
@UseGuards(JwtGuard)
export class GetUserOrdersController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('mine')
  getMine(@CurrentUser() user: RequestUser): Promise<GetUserOrdersResult[]> {
    return this.queryBus.execute(new GetUserOrdersQuery(user.userId));
  }
}
