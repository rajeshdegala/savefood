import { Controller, Get, Param } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetDealQuery } from './get-deal.query';
import type { GetDealResult } from './get-deal.result';

@Controller('deals')
export class GetDealController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get(':id')
  getById(@Param('id') id: string): Promise<GetDealResult> {
    return this.queryBus.execute(new GetDealQuery(id));
  }
}
