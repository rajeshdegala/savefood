import type { GetUserDashboardQuerySchema } from './get-user-dashboard.query.schema';

export class GetUserDashboardQuery implements GetUserDashboardQuerySchema {
  constructor(public readonly userId: string) {}
}
