import { IEvent } from '@nestjs/cqrs';
export declare class OrderCreatedEvent implements IEvent {
    readonly orderId: string;
    readonly userId: string;
    readonly dealId: string;
    readonly quantity: number;
    constructor(orderId: string, userId: string, dealId: string, quantity: number);
}
