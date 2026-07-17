import { Controller, Get, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import { GetUserDashboardQuery } from './get-user-dashboard.query';
import type { GetUserDashboardResult } from './get-user-dashboard.result';

@Controller('users')
@UseGuards(JwtGuard)
export class GetUserDashboardController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('me/dashboard')
  getDashboard(@CurrentUser() user: RequestUser): Promise<GetUserDashboardResult> {
    return this.queryBus.execute(new GetUserDashboardQuery(user.userId));
  }
}
