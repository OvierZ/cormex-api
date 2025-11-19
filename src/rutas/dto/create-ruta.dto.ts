import { IsInt, IsNotEmpty, IsString, Length, Matches, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

const MAX_CAPACITY_PERSONAL = 34;
const MAX_CAPACITY_ARTICULOS = 100;

export class CreateRutaDto {

  @IsNotEmpty({ message: 'La Ciudad es obligatoria.' })
  @IsInt({ message: 'La ID de Ciudad debe ser un número entero.' })
  idCiudad: number;

  @IsNotEmpty({ message: 'El Chófer es obligatorio.' })
  @IsInt({ message: 'La ID de Chófer debe ser un número entero.' })
  idChofer: number;

  @IsNotEmpty({ message: 'El Tipo de Servicio es obligatorio.' })
  @IsInt({ message: 'La ID de Tipo de Servicio debe ser 1 (Personal) o 2 (Artículos).' })
  idTipoServicio: number;

  // Requisito 3 y 4: Alfanumérico, Longitud máx. 15
  @IsNotEmpty({ message: 'El Nombre de Ruta es obligatorio.' })
  @IsString({ message: 'El Nombre de Ruta debe ser una cadena de texto.' })
  @Length(1, 15, { message: 'El Nombre de Ruta debe tener entre 1 y 15 caracteres.' })
  @Matches(/^[a-zA-Z0-9 ]*$/, { message: 'El Nombre de Ruta solo debe contener caracteres alfanuméricos.' })
  nombre: string;

  // Requisito 9: Capacidad debe ser mayor a cero.
  @IsNotEmpty({ message: 'La Capacidad es obligatoria.' })
  @IsInt({ message: 'La Capacidad debe ser un número entero.' })
  @Min(1, { message: 'La Capacidad debe ser mayor a cero.' })
  capacidad: number;
}
