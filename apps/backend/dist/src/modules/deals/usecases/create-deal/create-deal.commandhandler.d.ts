import { ICommandHandler } from '@nestjs/cqrs';
import { DealsRepository } from '../../repositories/deals.repository';
import { CreateDealCommand } from './create-deal.command';
import type { CreateDealResult } from './create-deal.result';
export declare class CreateDealCommandHandler implements ICommandHandler<CreateDealCommand, CreateDealResult> {
    private readonly dealsRepository;
    constructor(dealsRepository: DealsRepository);
    execute({ title, description, contactPhone, address, imageUrl, category, quantity, price, originalPrice, expiresAt, ownerId }: CreateDealCommand): Promise<CreateDealResult>;
}
