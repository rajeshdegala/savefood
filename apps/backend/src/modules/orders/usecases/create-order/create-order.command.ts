import type { CreateOrderCommandSchema } from './create-order.command.schema';

export class CreateOrderCommand implements CreateOrderCommandSchema {
  constructor(
    public readonly userId: string,
    public readonly dealId: string,
    public readonly quantity: number,
  ) {}
}
