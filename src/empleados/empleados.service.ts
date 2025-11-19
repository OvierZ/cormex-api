import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empleado } from '../entities/empleado.entity';

@Injectable()
export class EmpleadosService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleadoRepository: Repository<Empleado>,
  ) {}

  async findAvailableDrivers(idCiudad: number): Promise<Empleado[]> {
    return this.empleadoRepository
      .createQueryBuilder('empleado')
      .where('empleado.esta_activo = TRUE')
      .andWhere('empleado.id_ciudad = :idCiudad', { idCiudad })
      .leftJoin('rutas', 'ruta', 'ruta.id_chofer = empleado.id')
      .andWhere('ruta.id_chofer IS NULL')
      .select([
        'empleado.id',
        'empleado.nombre',
        'empleado.apellidoPaterno',
        'empleado.apellidoMaterno',
      ])
      .getMany();
  }

  async findFiltered(
    idCiudad?: number,
    nombreRuta?: string,
  ): Promise<Empleado[]> {
    const query = this.empleadoRepository.createQueryBuilder('empleado');

    if (nombreRuta) {
      query
        .innerJoin('rutas', 'ruta', 'ruta.id_chofer = empleado.id')
        .andWhere('LOWER(ruta.nombre) LIKE :nombreRuta', {
          nombreRuta: `%${nombreRuta.toLowerCase()}%`,
        });
    }

    if (idCiudad) {
      query.andWhere('empleado.id_ciudad = :idCiudad', { idCiudad });
    }

    query.select([
      'empleado.id',
      'empleado.nombre',
      'empleado.apellidoPaterno',
      'empleado.apellidoMaterno',
      'empleado.fechaNacimiento',
      'empleado.sueldo',
    ]);

    return query.getMany();
  }
}
