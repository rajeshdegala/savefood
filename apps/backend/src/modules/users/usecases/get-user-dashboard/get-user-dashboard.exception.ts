import { NotFoundException } from '@nestjs/common';

export class DashboardNotFoundException extends NotFoundException {
  constructor() {
    super('Dashboard not found');
  }
}
