import {
  Entity,
  PrimaryColumn,
  Column,
  OneToMany,
  type Relation,
} from 'typeorm';
import { Company } from '../companies/entities/company.entity.js';

@Entity('addresses')
export class Address {
  @PrimaryColumn({ type: 'integer' })
  id!: number;

  @Column({ type: 'varchar', nullable: true })
  title!: string | null;

  @OneToMany(() => Company, (company) => company.address)
  companies!: Relation<Company[]>;
}
