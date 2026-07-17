import type { DealStatus } from '@prisma/client';

export class GetAdminDealsQuery {
  constructor(public readonly status?: DealStatus) {}
}
