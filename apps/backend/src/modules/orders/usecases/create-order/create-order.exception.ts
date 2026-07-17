import { BadRequestException } from '@nestjs/common';

export class DealNotAvailableException extends BadRequestException {
  constructor(reason: string) {
    super(reason);
  }
}
