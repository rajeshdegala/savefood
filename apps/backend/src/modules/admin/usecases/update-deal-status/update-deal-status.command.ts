import type { DealStatus } from '@prisma/client';

export class UpdateDealStatusCommand {
  constructor(
    public readonly dealId: string,
    public readonly status: DealStatus,
  ) {}
}
