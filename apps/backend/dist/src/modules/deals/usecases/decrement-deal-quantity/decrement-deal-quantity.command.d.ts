import type { DecrementDealQuantityCommandSchema } from './decrement-deal-quantity.command.schema';
export declare class DecrementDealQuantityCommand implements DecrementDealQuantityCommandSchema {
    readonly dealId: string;
    readonly quantity: number;
    constructor(dealId: string, quantity: number);
}
