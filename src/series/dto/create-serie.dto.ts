import { IsString, IsNotEmpty, IsUrl } from 'class-validator';

export class CreateSerieDto {
  @IsString({ message: 'El título debe ser valor de texto' })
  @IsNotEmpty({ message: 'El título es obligatorio!' })
  titulo: string;

  @IsString({ message: 'El género debe ser valor de texto' })
  @IsNotEmpty({ message: 'El género es obligatorio!' })
  genero: string;

  @IsString({ message: 'La sinopsis debe ser valor de texto' })
  @IsNotEmpty({ message: 'La sinopsis es obligatorio!' })
  sinopsis: string;

  @IsUrl({}, { message: 'La URL de la portada debe ser valor de texto' })
  @IsNotEmpty({ message: 'La URL de la portada es obligatorio!' })
  urlPortada: string;
}
