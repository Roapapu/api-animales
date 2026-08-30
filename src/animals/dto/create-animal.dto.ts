import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateAnimalDto {
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @IsString()
  @IsNotEmpty()
  especie!: string;

  @IsString()
  @IsOptional() // Opcional ya que el requerimiento dice "Raza si aplica"
  raza?: string;

  @IsNumber()
  @Min(0)
  edad!: number;

  @IsNumber()
  @Min(0)
  peso!: number;
}