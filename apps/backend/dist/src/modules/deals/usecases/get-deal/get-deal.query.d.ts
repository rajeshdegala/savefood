import type { GetDealQuerySchema } from './get-deal.query.schema';
export declare class GetDealQuery implements GetDealQuerySchema {
    readonly dealId: string;
    constructor(dealId: string);
}
