import type { DealStatus } from '@prisma/client';
export declare class UpdateDealStatusCommand {
    readonly dealId: string;
    readonly status: DealStatus;
    constructor(dealId: string, status: DealStatus);
}
