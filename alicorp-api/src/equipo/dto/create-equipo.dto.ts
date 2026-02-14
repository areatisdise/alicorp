import { IsString, IsNotEmpty, IsOptional, IsInt, IsEnum } from 'class-validator';

export enum TipoEquipo {
  M = 'M',
  Q = 'Q'
}

export enum IndicadorABC {
  A = 'A',
  B = 'B',
  C = 'C'
}

export class CreateEquipoDto {
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsEnum(TipoEquipo)
  @IsNotEmpty()
  tipo: TipoEquipo;

  @IsString()
  @IsOptional()
  fabricante?: string;

  @IsString()
  @IsOptional()
  modelo?: string;

  @IsString()
  @IsOptional()
  numeroParte?: string;

  @IsString()
  @IsOptional()
  numeroSerie?: string;

  @IsInt()
  @IsOptional()
  anioFabricacion?: number;

  @IsEnum(IndicadorABC)
  @IsOptional()
  indicadorABC?: IndicadorABC;

  @IsString()
  @IsOptional()
  imagenUrl?: string;

  @IsInt()
  @IsNotEmpty()
  procesoId: number;  // ✅ Todos estos campos SÍ existen en el schema
}