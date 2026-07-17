import type { CreateOrderCommandSchema } from './create-order.command.schema';
export declare class CreateOrderCommand implements CreateOrderCommandSchema {
    readonly userId: string;
    readonly dealId: string;
    readonly quantity: number;
    constructor(userId: string, dealId: string, quantity: number);
}
