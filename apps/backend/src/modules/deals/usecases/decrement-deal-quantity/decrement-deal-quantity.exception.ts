import { BadRequestException } from '@nestjs/common';

export class InsufficientDealQuantityException extends BadRequestException {
  constructor() {
    super('Insufficient deal quantity');
  }
}
