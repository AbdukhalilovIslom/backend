import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('portfolio_content')
export class PortfolioContentEntity {
  @PrimaryColumn()
  key!: string;

  @Column({ type: 'jsonb' })
  value!: unknown;
}
