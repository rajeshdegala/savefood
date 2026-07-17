import type { GetUserQuerySchema } from './get-user.query.schema';

export class GetUserQuery implements GetUserQuerySchema {
  constructor(public readonly userId: string) {}
}
