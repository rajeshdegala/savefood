import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { UsersRepository } from './repositories/users.repository';
import { GetUserController } from './usecases/get-user/get-user.controller';
import { GetUserQueryHandler } from './usecases/get-user/get-user.queryhandler';
import { GetUserDashboardController } from './usecases/get-user-dashboard/get-user-dashboard.controller';
import { GetUserDashboardQueryHandler } from './usecases/get-user-dashboard/get-user-dashboard.queryhandler';

const QueryHandlers = [GetUserQueryHandler, GetUserDashboardQueryHandler];

@Module({
  imports: [CqrsModule],
  controllers: [GetUserController, GetUserDashboardController],
  providers: [...QueryHandlers, UsersRepository],
})
export class UsersModule {}
