import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { User } from './user.entity.js';
import { Company } from '../companies/entities/company.entity.js';

@Entity('ratings')
export class Rating {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'integer', nullable: true })
  rating!: number | null;

  @Column({ type: 'text', nullable: true })
  comment!: string | null;

  @Column({ name: 'user_id', type: 'integer' })
  userId!: number;

  @ManyToOne(() => User, (user) => user.ratings, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user!: Relation<User>;

  @Column({ name: 'reviewed_company_id', type: 'integer' })
  reviewedCompanyId!: number;

  @ManyToOne(() => Company, (company) => company.ratings, { nullable: false })
  @JoinColumn({ name: 'reviewed_company_id' })
  reviewedCompany!: Relation<Company>;
}
