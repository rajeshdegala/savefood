import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { GetPartnerDealsQuery } from './get-partner-deals.query';
import type { GetPartnerDealsResult } from './get-partner-deals.result';

@QueryHandler(GetPartnerDealsQuery)
export class GetPartnerDealsQueryHandler
  implements IQueryHandler<GetPartnerDealsQuery, GetPartnerDealsResult>
{
  constructor(private readonly dealsRepository: DealsRepository) {}

  async execute({ ownerId }: GetPartnerDealsQuery): Promise<GetPartnerDealsResult> {
    const restaurant = await this.dealsRepository.findRestaurantByOwnerId(ownerId);
    if (!restaurant) return [];
    return this.dealsRepository.findByRestaurantId(restaurant.id);
  }
}
