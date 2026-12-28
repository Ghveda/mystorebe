import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Company } from '../../companies/entities/company.entity.js';
import { Product } from '../../products/entities/product.entity.js';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', nullable: true })
  title!: string | null;

  @Column({ type: 'varchar', nullable: true })
  icon!: string | null;

  @Column({ name: 'company_id', type: 'integer' })
  companyId!: number;

  @ManyToOne(() => Company, (company) => company.categories, {
    nullable: false,
  })
  @JoinColumn({ name: 'company_id' })
  company!: Relation<Company>;

  @OneToMany(() => Product, (product) => product.category)
  products!: Relation<Product[]>;
}
