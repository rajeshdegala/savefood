import { Body, Controller, Param, Patch, UseGuards } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../../common/guards/roles.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { UpdateDealStatusCommand } from './update-deal-status.command';
import { UpdateDealStatusRequest } from './update-deal-status.request';

@Controller('admin')
@UseGuards(JwtGuard, RolesGuard)
@Roles('ADMIN')
export class UpdateDealStatusController {
  constructor(private readonly commandBus: CommandBus) {}

  @Patch('deals/:id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() req: UpdateDealStatusRequest,
  ): Promise<object> {
    return this.commandBus.execute(new UpdateDealStatusCommand(id, req.status));
  }
}
