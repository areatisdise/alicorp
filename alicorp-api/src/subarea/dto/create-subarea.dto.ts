import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateSubAreaDto {
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsInt()
  @IsNotEmpty()
  areaId: number;
}