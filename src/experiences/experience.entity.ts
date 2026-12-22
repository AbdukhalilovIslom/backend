import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('experiences')
export class ExperienceEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  period!: string;

  @Column()
  company!: string;

  @Column({ type: 'varchar', nullable: true })
  href!: string | null;

  @Column('text')
  description!: string;

  @Column()
  stack!: string;
}
