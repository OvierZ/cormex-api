import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { TipoServicio } from '././tipo-servicio.entity';
import { Empleado } from './empleado.entity';
import { Ciudad } from './ciudad.entity';

@Entity('rutas')
export class Ruta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_ciudad' })
  idCiudad: number;

  @ManyToOne(() => Ciudad)
  @JoinColumn({ name: 'id_ciudad' })
  ciudad: Ciudad;

  @Column({ name: 'id_chofer' })
  idChofer: number;

  @ManyToOne(() => Empleado)
  @JoinColumn({ name: 'id_chofer' })
  chofer: Empleado;

  @Column({ name: 'id_tipo_servicio' })
  idTipoServicio: number;

  @ManyToOne(() => TipoServicio)
  @JoinColumn({ name: 'id_tipo_servicio' })
  tipoServicio: TipoServicio;

  @Column({ length: 15 })
  nombre: string;

  @Column()
  capacidad: number;
}
