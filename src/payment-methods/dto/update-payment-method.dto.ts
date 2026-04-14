import { IsOptional, IsString } from 'class-validator';

export class UpdatePaymentMethodDto {
  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsString()
  details?: string;
}