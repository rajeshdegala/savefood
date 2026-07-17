import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { AdminRepository } from '../../repositories/admin.repository';
import { UpdateDealStatusCommand } from './update-deal-status.command';

@CommandHandler(UpdateDealStatusCommand)
export class UpdateDealStatusCommandHandler implements ICommandHandler<UpdateDealStatusCommand> {
  constructor(private readonly adminRepository: AdminRepository) {}

  execute({ dealId, status }: UpdateDealStatusCommand): Promise<object> {
    return this.adminRepository.updateDealStatus(dealId, status);
  }
}
