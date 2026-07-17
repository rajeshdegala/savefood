import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { AdminRepository } from './repositories/admin.repository';
import { GetAdminStatsController } from './usecases/get-admin-stats/get-admin-stats.controller';
import { GetAdminStatsQueryHandler } from './usecases/get-admin-stats/get-admin-stats.queryhandler';
import { GetAdminUsersController } from './usecases/get-admin-users/get-admin-users.controller';
import { GetAdminUsersQueryHandler } from './usecases/get-admin-users/get-admin-users.queryhandler';
import { GetAdminPartnersController } from './usecases/get-admin-partners/get-admin-partners.controller';
import { GetAdminPartnersQueryHandler } from './usecases/get-admin-partners/get-admin-partners.queryhandler';
import { GetAdminDealsController } from './usecases/get-admin-deals/get-admin-deals.controller';
import { GetAdminDealsQueryHandler } from './usecases/get-admin-deals/get-admin-deals.queryhandler';
import { GetAdminOrdersController } from './usecases/get-admin-orders/get-admin-orders.controller';
import { GetAdminOrdersQueryHandler } from './usecases/get-admin-orders/get-admin-orders.queryhandler';
import { GetAdminPaymentsController } from './usecases/get-admin-payments/get-admin-payments.controller';
import { GetAdminPaymentsQueryHandler } from './usecases/get-admin-payments/get-admin-payments.queryhandler';
import { UpdateDealStatusController } from './usecases/update-deal-status/update-deal-status.controller';
import { UpdateDealStatusCommandHandler } from './usecases/update-deal-status/update-deal-status.commandhandler';

const QueryHandlers = [
  GetAdminStatsQueryHandler,
  GetAdminUsersQueryHandler,
  GetAdminPartnersQueryHandler,
  GetAdminDealsQueryHandler,
  GetAdminOrdersQueryHandler,
  GetAdminPaymentsQueryHandler,
];

const CommandHandlers = [UpdateDealStatusCommandHandler];

@Module({
  imports: [CqrsModule],
  controllers: [
    GetAdminStatsController,
    GetAdminUsersController,
    GetAdminPartnersController,
    GetAdminDealsController,
    GetAdminOrdersController,
    GetAdminPaymentsController,
    UpdateDealStatusController,
  ],
  providers: [...QueryHandlers, ...CommandHandlers, AdminRepository],
})
export class AdminModule {}
