import { IsNumber, IsUUID, Min } from 'class-validator';

export class CreateOrderRequest {
  @IsUUID()
  dealId: string;

  @IsNumber()
  @Min(1)
  quantity: number;
}
