import { IsString, IsNumber, IsOptional, IsArray } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  nailArtistId: string;

  @IsOptional()
  @IsString()
  nailStyleId?: string;

  @IsOptional()
  @IsString()
  nailStyleName?: string;

  @IsNumber()
  duration: number;

  @IsString()
  appointmentDate: string;

  @IsString()
  appointmentTime: string;

  @IsString()
  address: string;

  @IsOptional()
  @IsString()
  addressDetail?: string;

  @IsOptional()
  @IsString()
  referenceImage?: string;

  @IsOptional()
  @IsArray()
  selectedAccessories?: string[];

  @IsOptional()
  @IsString()
  colorHex?: string;

  @IsOptional()
  @IsString()
  colorName?: string;

  @IsNumber()
  totalPrice: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
