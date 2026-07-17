import type { GetDealQuerySchema } from './get-deal.query.schema';

export class GetDealQuery implements GetDealQuerySchema {
  constructor(public readonly dealId: string) {}
}
