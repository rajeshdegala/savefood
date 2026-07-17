import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { GetDealQuery } from './get-deal.query';
import { DealNotFoundException } from './get-deal.exception';
import type { GetDealResult } from './get-deal.result';

@QueryHandler(GetDealQuery)
export class GetDealQueryHandler implements IQueryHandler<GetDealQuery, GetDealResult> {
  constructor(private readonly dealsRepository: DealsRepository) {}

  async execute({ dealId }: GetDealQuery): Promise<GetDealResult> {
    const deal = await this.dealsRepository.findById(dealId);
    if (!deal) throw new DealNotFoundException();
    return deal;
  }
}
