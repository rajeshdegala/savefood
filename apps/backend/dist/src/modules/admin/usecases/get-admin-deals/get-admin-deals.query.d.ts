import type { DealStatus } from '@prisma/client';
export declare class GetAdminDealsQuery {
    readonly status?: DealStatus | undefined;
    constructor(status?: DealStatus | undefined);
}
