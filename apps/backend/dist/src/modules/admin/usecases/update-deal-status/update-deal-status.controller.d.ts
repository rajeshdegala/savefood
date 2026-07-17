import { CommandBus } from '@nestjs/cqrs';
import { UpdateDealStatusRequest } from './update-deal-status.request';
export declare class UpdateDealStatusController {
    private readonly commandBus;
    constructor(commandBus: CommandBus);
    updateStatus(id: string, req: UpdateDealStatusRequest): Promise<object>;
}
