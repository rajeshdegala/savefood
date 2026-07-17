import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { JwtGuard } from '../../../../common/guards/jwt.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';
import type { RequestUser } from '../../../../common/decorators/current-user.decorator';
import { CreateDealCommand } from './create-deal.command';
import { CreateDealRequest } from './create-deal.request';
import type { CreateDealResult } from './create-deal.result';

@Controller('deals')
@UseGuards(JwtGuard)
export class CreateDealController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  create(
    @Body() req: CreateDealRequest,
    @CurrentUser() user: RequestUser,
  ): Promise<CreateDealResult> {
    return this.commandBus.execute(
      new CreateDealCommand(
        req.title,
        req.quantity,
        req.price,
        req.expiresAt,
        user.userId,
        req.description,
        req.contactPhone,
        req.address,
        req.imageUrl,
        req.category,
        req.originalPrice,
      ),
    );
  }
}
