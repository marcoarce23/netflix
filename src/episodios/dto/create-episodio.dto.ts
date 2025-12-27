/**
 * DTO para crear un nuevo episodio
 * Un episodio DEBE estar asociado a una serie
 */
import { IsString, IsNotEmpty, IsNumber, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateEpisodioDto {
  @IsString({ message: 'El título debe ser un texto' })
  @IsNotEmpty({ message: 'El título es requerido' })
  titulo: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'La duración debe ser  valro numerico' })
  @IsPositive({ message: 'La duración debe ser valor positivo' })
  duracion: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'El número de capítulo debe ser numerico' })
  @IsPositive({ message: 'El número de capítulo ser valor positivo' })
  numeroCapitulo: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'El ID de la serie debe ser numerico' })
  @IsPositive({ message: 'El ID de la serie debe ser valor positivo' })
  serieId: number;
}
