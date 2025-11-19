import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ruta } from '../entities/ruta.entity';
import { CreateRutaDto } from './dto/create-ruta.dto';

@Injectable()
export class RutasService {
  constructor(
    @InjectRepository(Ruta)
    private readonly rutaRepository: Repository<Ruta>,
  ) {}

  async create(rutaData: CreateRutaDto): Promise<Ruta> {
    const nuevaRuta = this.rutaRepository.create(rutaData);
    try {
      return await this.rutaRepository.save(nuevaRuta);
    } catch (error) {
      console.error('Error de grabación de ruta en BD:', error);
      throw new BadRequestException(
        'Error al grabar la ruta. Revise el nombre, chófer o restricciones.',
      );
    }
  }
  async findRoutes(idCiudad?: number, nombreRuta?: string): Promise<Ruta[]> {
    const query = this.rutaRepository
      .createQueryBuilder('ruta')
      //.leftJoinAndSelect('ruta.tiposervicio', 'tiposervicio')
      .leftJoinAndSelect('ruta.chofer', 'chofer');

    if (idCiudad) {
      query.andWhere('ruta.id_ciudad = :idCiudad', { idCiudad });
    }

    if (nombreRuta) {
      query.andWhere('LOWER(ruta.nombre) LIKE :nombreRuta', {
        nombreRuta: `%${nombreRuta.toLowerCase()}%`,
      });
    }

    return query.getMany();
  }

  async findOne(id: number): Promise<Ruta> {
    const ruta = await this.rutaRepository.findOne({
      where: { id },
      relations: ['chofer', 'ciudad'],
    });

    if (!ruta) {
      throw new NotFoundException(`Ruta con ID ${id} no encontrada.`);
    }
    return ruta;
  }

  async update(id: number, updateData: Partial<CreateRutaDto>): Promise<Ruta> {
    const allowedUpdates: Partial<Ruta> = {
      idChofer: updateData.idChofer,
      idTipoServicio: updateData.idTipoServicio,
      capacidad: updateData.capacidad,
    };

    await this.rutaRepository.update(id, allowedUpdates);

    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.rutaRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Ruta con ID ${id} no encontrada.`);
    }
  }
}
