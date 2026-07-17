import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { DealsRepository } from './repositories/deals.repository';
import { CreateDealController } from './usecases/create-deal/create-deal.controller';
import { CreateDealCommandHandler } from './usecases/create-deal/create-deal.commandhandler';
import { GetActiveDealsController } from './usecases/get-active-deals/get-active-deals.controller';
import { GetActiveDealsQueryHandler } from './usecases/get-active-deals/get-active-deals.queryhandler';
import { GetDealController } from './usecases/get-deal/get-deal.controller';
import { GetDealQueryHandler } from './usecases/get-deal/get-deal.queryhandler';
import { GetPartnerDealsController } from './usecases/get-partner-deals/get-partner-deals.controller';
import { GetPartnerDealsQueryHandler } from './usecases/get-partner-deals/get-partner-deals.queryhandler';
import { DecrementDealQuantityCommandHandler } from './usecases/decrement-deal-quantity/decrement-deal-quantity.commandhandler';

const CommandHandlers = [CreateDealCommandHandler, DecrementDealQuantityCommandHandler];
const QueryHandlers = [GetDealQueryHandler, GetPartnerDealsQueryHandler, GetActiveDealsQueryHandler];

@Module({
  imports: [CqrsModule],
  // Order matters: specific routes must come before wildcard :id
  controllers: [CreateDealController, GetActiveDealsController, GetPartnerDealsController, GetDealController],
  providers: [...CommandHandlers, ...QueryHandlers, DealsRepository],
})
export class DealsModule {}
