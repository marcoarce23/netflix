import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Debe ingresar un email debe ser válido' })
  @IsNotEmpty({ message: 'El email es un  campo requerido!' })
  email: string;

  @IsString({ message: 'La contraseña debe ser un texto' })
  @IsNotEmpty({ message: 'La contraseña es obligatoria!' })
  @MinLength(6, {
    message: 'La contraseña debe tener al menos 6 caracteres como minimo.',
  })
  password: string;
}
