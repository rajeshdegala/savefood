import type { GetUserOrdersQuerySchema } from './get-user-orders.query.schema';

export class GetUserOrdersQuery implements GetUserOrdersQuerySchema {
  constructor(public readonly userId: string) {}
}
