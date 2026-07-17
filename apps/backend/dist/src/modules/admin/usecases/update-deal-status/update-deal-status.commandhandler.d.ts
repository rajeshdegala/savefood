import { ICommandHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { UpdateDealStatusCommand } from './update-deal-status.command';
export declare class UpdateDealStatusCommandHandler implements ICommandHandler<UpdateDealStatusCommand> {
    private readonly adminRepository;
    constructor(adminRepository: AdminRepository);
    execute({ dealId, status }: UpdateDealStatusCommand): Promise<object>;
}
