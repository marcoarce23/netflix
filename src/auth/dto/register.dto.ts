import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'El email debe ser válido (@)' })
  @IsNotEmpty({ message: 'El email no puede ser vacio' })
  email: string;

  @IsString({ message: 'La contraseña debe ser de tipo texto' })
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @MinLength(6, {
    message: 'La contraseña debe tener al menos 6 caracteres como nimimo',
  })
  password: string;
}
