import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('ciudades')
export class Ciudad {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true, name: 'nombre' })
  nombre: string;
}
