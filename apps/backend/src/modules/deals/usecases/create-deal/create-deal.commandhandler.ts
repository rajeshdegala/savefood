import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { CreateDealCommand } from './create-deal.command';
import { RestaurantNotFoundException } from './create-deal.exception';
import type { CreateDealResult } from './create-deal.result';

@CommandHandler(CreateDealCommand)
export class CreateDealCommandHandler
  implements ICommandHandler<CreateDealCommand, CreateDealResult>
{
  constructor(private readonly dealsRepository: DealsRepository) {}

  async execute({ title, description, contactPhone, address, imageUrl, category, quantity, price, originalPrice, expiresAt, ownerId }: CreateDealCommand): Promise<CreateDealResult> {
    const restaurant = await this.dealsRepository.findRestaurantByOwnerId(ownerId);
    if (!restaurant) throw new RestaurantNotFoundException();

    return this.dealsRepository.create({
      title,
      description,
      contactPhone,
      address,
      imageUrl,
      category,
      quantity,
      price,
      originalPrice,
      expiresAt: new Date(expiresAt),
      restaurantId: restaurant.id,
    });
  }
}
