import { ConflictException } from '@nestjs/common';

export class PhoneAlreadyRegisteredException extends ConflictException {
  constructor() {
    super('Phone number already registered');
  }
}
