import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { RutasService } from './rutas.service';
import { Ruta } from '../entities/ruta.entity';
import { CreateRutaDto } from './dto/create-ruta.dto';

@Controller('rutas')
export class RutasController {
  constructor(private readonly rutasService: RutasService) {}

  @Post()
  create(@Body() rutaData: CreateRutaDto): Promise<Ruta> {
    return this.rutasService.create(rutaData);
  }

  @Get()
  findFiltered(
    @Query('idCiudad') idCiudad?: string,
    @Query('nombre') nombre?: string,
  ): Promise<Ruta[]> {
    const ciudadId = idCiudad ? parseInt(idCiudad, 10) : undefined;
    return this.rutasService.findRoutes(ciudadId, nombre);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Ruta> {
    return this.rutasService.findOne(+id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<CreateRutaDto>,
  ): Promise<Ruta> {
    return this.rutasService.update(+id, updateData);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rutasService.remove(+id);
  }
}
