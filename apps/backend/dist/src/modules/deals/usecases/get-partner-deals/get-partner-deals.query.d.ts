import type { GetPartnerDealsQuerySchema } from './get-partner-deals.query.schema';
export declare class GetPartnerDealsQuery implements GetPartnerDealsQuerySchema {
    readonly ownerId: string;
    constructor(ownerId: string);
}
