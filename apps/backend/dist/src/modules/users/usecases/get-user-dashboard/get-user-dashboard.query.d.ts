import type { GetUserDashboardQuerySchema } from './get-user-dashboard.query.schema';
export declare class GetUserDashboardQuery implements GetUserDashboardQuerySchema {
    readonly userId: string;
    constructor(userId: string);
}
