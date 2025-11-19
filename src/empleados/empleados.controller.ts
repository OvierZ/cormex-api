import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { EmpleadosService } from './empleados.service';
import { Empleado } from '../entities/empleado.entity';

@Controller('empleados')
export class EmpleadosController {
  constructor(private readonly empleadosService: EmpleadosService) {}

  @Get('disponibles/:idCiudad')
  findAvailableDrivers(
    @Param('idCiudad', ParseIntPipe) idCiudad: number,
  ): Promise<Empleado[]> {
    return this.empleadosService.findAvailableDrivers(idCiudad);
  }

  @Get()
  findFiltered(
    @Query('idCiudad') idCiudad?: string,
    @Query('nombreRuta') nombreRuta?: string,
  ): Promise<Empleado[]> {
    const ciudadId = idCiudad ? parseInt(idCiudad, 10) : undefined;

    return this.empleadosService.findFiltered(ciudadId, nombreRuta);
  }
}
