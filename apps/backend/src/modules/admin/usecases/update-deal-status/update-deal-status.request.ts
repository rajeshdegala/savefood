import { IsEnum } from 'class-validator';
import { DealStatus } from '@prisma/client';

export class UpdateDealStatusRequest {
  @IsEnum(DealStatus)
  status!: DealStatus;
}
