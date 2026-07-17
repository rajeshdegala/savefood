import { CommandBus } from '@nestjs/cqrs';
import { RegisterPartnerRequest } from './register-partner.request';
import type { RegisterPartnerResult } from './register-partner.result';
export declare class RegisterPartnerController {
    private readonly commandBus;
    constructor(commandBus: CommandBus);
    register(req: RegisterPartnerRequest): Promise<RegisterPartnerResult>;
}
