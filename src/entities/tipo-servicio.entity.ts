import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('tiposservicio')
export class TipoServicio {
  @PrimaryColumn()
  id: number;

  @Column()
  descripcion: string;

  @Column({ name: 'capacidad_maxima' })
  capacidadMaxima: number;
}
