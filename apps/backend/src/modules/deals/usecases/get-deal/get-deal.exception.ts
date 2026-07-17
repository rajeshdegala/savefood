import { NotFoundException } from '@nestjs/common';

export class DealNotFoundException extends NotFoundException {
  constructor() {
    super('Deal not found');
  }
}
