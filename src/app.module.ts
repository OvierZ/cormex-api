import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CiudadesModule } from './ciudades/ciudades.module';
import { EmpleadosModule } from './empleados/empleados.module';
import { RutasModule } from './rutas/rutas.module';
import { TipoServicio } from './entities/tipo-servicio.entity';
import { Empleado } from './entities/empleado.entity';
import { Ruta } from './entities/ruta.entity';
import { Ciudad } from './entities/ciudad.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST,
      port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DATABASE,
      entities: [Ciudad, TipoServicio, Empleado, Ruta],
      autoLoadEntities: true,
      synchronize: false,
    }),
    CiudadesModule,
    EmpleadosModule,
    RutasModule,
    TipoServicio,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
