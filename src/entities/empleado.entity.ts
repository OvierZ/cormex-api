import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Ciudad } from './ciudad.entity';

@Entity('empleados')
export class Empleado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_ciudad' })
  idCiudad: number;

  @ManyToOne(() => Ciudad)
  @JoinColumn({ name: 'id_ciudad' })
  ciudad: Ciudad;

  @Column({ length: 15 })
  nombre: string;

  @Column({ name: 'apellido_paterno', length: 15 })
  apellidoPaterno: string;

  @Column({ name: 'apellido_materno', length: 15 })
  apellidoMaterno: string;

  @Column({ name: 'fecha_nacimiento', type: 'date' })
  fechaNacimiento: Date;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  sueldo: number;

  @Column({ name: 'esta_activo', default: true })
  estaActivo: boolean;
}
