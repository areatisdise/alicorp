import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateProcesoDto {
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsInt()
  @IsNotEmpty()
  subAreaId: string;  // ✅ Solo estos 3 campos
}