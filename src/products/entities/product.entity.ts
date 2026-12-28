import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Category } from '../../categories/entities/category.entity.js';
import { Company } from '../../companies/entities/company.entity.js';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', nullable: true })
  title!: string | null;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ name: 'image_url', type: 'varchar', nullable: true })
  imageUrl!: string | null;

  @Column({ name: 'cost_price', type: 'double precision', nullable: true })
  costPrice!: number | null;

  @Column({ name: 'selling_price', type: 'double precision', nullable: true })
  sellingPrice!: number | null;

  @Column({ name: 'is_sold', type: 'boolean', nullable: true })
  isSold!: boolean | null;

  @Column({ name: 'show_product', type: 'boolean', nullable: true })
  showProduct!: boolean | null;

  @Column({ type: 'integer', nullable: true })
  amount!: number | null;

  @Column({ name: 'category_id', type: 'integer' })
  categoryId!: number;

  @ManyToOne(() => Category, (category) => category.products, {
    nullable: false,
  })
  @JoinColumn({ name: 'category_id' })
  category!: Relation<Category>;

  @Column({ name: 'company_id', type: 'integer' })
  companyId!: number;

  @ManyToOne(() => Company, (company) => company.products, { nullable: false })
  @JoinColumn({ name: 'company_id' })
  company!: Relation<Company>;
}
