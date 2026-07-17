import type { DecrementDealQuantityCommandSchema } from './decrement-deal-quantity.command.schema';

export class DecrementDealQuantityCommand implements DecrementDealQuantityCommandSchema {
  constructor(
    public readonly dealId: string,
    public readonly quantity: number,
  ) {}
}
