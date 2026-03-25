import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('flows')
export class FlowEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'jsonb' })
  nodes: any;

  @Column({ type: 'jsonb' })
  edges: any;

  @UpdateDateColumn()
  updatedAt: Date;
}
