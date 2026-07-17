import { BadRequestException, NotFoundException } from '@nestjs/common';

export class InvalidDealDataException extends BadRequestException {
  constructor(reason: string) {
    super(reason);
  }
}

export class RestaurantNotFoundException extends NotFoundException {
  constructor() {
    super('Restaurant not found for this partner');
  }
}
