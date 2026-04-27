import { IsString, IsOptional, IsArray } from 'class-validator';
import { AfterSalesType } from '../after-sales.entity';

export class CreateAfterSalesDto {
  @IsString()
  bookingId: string;

  @IsString()
  nailArtistId: string;

  @IsString()
  type: AfterSalesType;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  images?: string[];
}
