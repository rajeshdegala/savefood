import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { DecrementDealQuantityCommand } from './decrement-deal-quantity.command';

@CommandHandler(DecrementDealQuantityCommand)
export class DecrementDealQuantityCommandHandler
  implements ICommandHandler<DecrementDealQuantityCommand>
{
  constructor(private readonly dealsRepository: DealsRepository) {}

  execute({ dealId, quantity }: DecrementDealQuantityCommand) {
    return this.dealsRepository.decrementQuantity(dealId, quantity);
  }
}
