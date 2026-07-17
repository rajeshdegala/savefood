import { ConflictException } from '@nestjs/common';

export class PartnerPhoneAlreadyRegisteredException extends ConflictException {
  constructor() {
    super('Phone number already registered');
  }
}
