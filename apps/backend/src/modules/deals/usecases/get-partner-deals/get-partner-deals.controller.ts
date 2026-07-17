import { Controller, Get, UseGuards } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import { GetPartnerDealsQuery } from './get-partner-deals.query';
import type { GetPartnerDealsResult } from './get-partner-deals.result';

@Controller('deals')
@UseGuards(JwtGuard)
export class GetPartnerDealsController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get('my')
  getMyDeals(@CurrentUser() user: RequestUser): Promise<GetPartnerDealsResult> {
    return this.queryBus.execute(new GetPartnerDealsQuery(user.userId));
  }
}
