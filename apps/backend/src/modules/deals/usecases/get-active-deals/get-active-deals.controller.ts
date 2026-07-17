import { Controller, Get } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { GetActiveDealsQuery } from './get-active-deals.query';
import type { GetActiveDealsResult } from './get-active-deals.result';

@Controller('deals')
export class GetActiveDealsController {
  constructor(private readonly queryBus: QueryBus) {}

  @Get()
  getAll(): Promise<GetActiveDealsResult> {
    return this.queryBus.execute(new GetActiveDealsQuery());
  }
}
