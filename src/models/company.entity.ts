import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Address } from './address.entity.js';
import { CompanyCategory } from './company-category.entity.js';
import { User } from './user.entity.js';
import { Social } from './social.entity.js';
import { Category } from './category.entity.js';
import { Product } from './product.entity.js';
import { Rating } from './rating.entity.js';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', nullable: true })
  name!: string | null;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ name: 'logo_url', type: 'varchar', nullable: true })
  logoUrl!: string | null;

  @Column({ name: 'establishment_date', type: 'date', nullable: true })
  establishmentDate!: string | null;

  @Column({ name: 'address_id', type: 'integer' })
  addressId!: number;

  @ManyToOne(() => Address, (address) => address.companies, { nullable: false })
  @JoinColumn({ name: 'address_id' })
  address!: Relation<Address>;

  @Column({ name: 'company_category_id', type: 'integer' })
  companyCategoryId!: number;

  @ManyToOne(() => CompanyCategory, (category) => category.companies, {
    nullable: false,
  })
  @JoinColumn({ name: 'company_category_id' })
  companyCategory!: Relation<CompanyCategory>;

  @Column({ name: 'user_id', type: 'integer' })
  userId!: number;

  @ManyToOne(() => User, (user) => user.companies, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user!: Relation<User>;

  @OneToMany(() => Social, (social) => social.company)
  socials!: Relation<Social[]>;

  @OneToMany(() => Category, (category) => category.company)
  categories!: Relation<Category[]>;

  @OneToMany(() => Product, (product) => product.company)
  products!: Relation<Product[]>;

  @OneToMany(() => Rating, (rating) => rating.reviewedCompany)
  ratings!: Relation<Rating[]>;
}
