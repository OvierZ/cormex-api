import { Controller, Get } from '@nestjs/common';
import { CiudadesService } from './ciudades.service';
import { Ciudad } from '../entities/ciudad.entity';

@Controller('ciudades')
export class CiudadesController {
  constructor(private readonly ciudadesService: CiudadesService) {}

  @Get()
  findAll(): Promise<Ciudad[]> {
    return this.ciudadesService.findAll();
  }
}
