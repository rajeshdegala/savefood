import type { GetUserOrdersQuerySchema } from './get-user-orders.query.schema';
export declare class GetUserOrdersQuery implements GetUserOrdersQuerySchema {
    readonly userId: string;
    constructor(userId: string);
}
