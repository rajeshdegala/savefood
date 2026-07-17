import type { GetUserQuerySchema } from './get-user.query.schema';
export declare class GetUserQuery implements GetUserQuerySchema {
    readonly userId: string;
    constructor(userId: string);
}
