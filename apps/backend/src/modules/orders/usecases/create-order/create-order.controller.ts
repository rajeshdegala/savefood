import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import { CreateOrderCommand } from './create-order.command';
import { CreateOrderRequest } from './create-order.request';
import type { CreateOrderResult } from './create-order.result';

@Controller('orders')
@UseGuards(JwtGuard)
export class CreateOrderController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  create(
    @CurrentUser() user: RequestUser,
    @Body() req: CreateOrderRequest,
  ): Promise<CreateOrderResult> {
    return this.commandBus.execute(new CreateOrderCommand(user.userId, req.dealId, req.quantity));
  }
}
