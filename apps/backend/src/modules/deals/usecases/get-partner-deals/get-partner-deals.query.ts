import type { GetPartnerDealsQuerySchema } from './get-partner-deals.query.schema';

export class GetPartnerDealsQuery implements GetPartnerDealsQuerySchema {
  constructor(public readonly ownerId: string) {}
}
