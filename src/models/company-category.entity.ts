import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Company } from '../companies/entities/company.entity.js';

@Entity('company_categories')
export class CompanyCategory {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', nullable: true })
  title!: string | null;

  @OneToMany(() => Company, (company) => company.companyCategory)
  companies!: Relation<Company[]>;
}
