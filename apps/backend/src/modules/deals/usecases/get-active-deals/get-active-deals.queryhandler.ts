import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { GetActiveDealsQuery } from './get-active-deals.query';
import type { GetActiveDealsResult } from './get-active-deals.result';

@QueryHandler(GetActiveDealsQuery)
export class GetActiveDealsQueryHandler
  implements IQueryHandler<GetActiveDealsQuery, GetActiveDealsResult>
{
  constructor(private readonly dealsRepository: DealsRepository) {}

  execute(): Promise<GetActiveDealsResult> {
    return this.dealsRepository.findAllActive() as Promise<GetActiveDealsResult>;
  }
}
