import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class RouteEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  path: string;

  @Column('jsonb')
  payload: any;
}
