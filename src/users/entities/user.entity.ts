import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { UserRole } from '../../models/user-role.entity.js';
import { Company } from '../../companies/entities/company.entity.js';
import { Rating } from '../../models/rating.entity.js';
import { Subscription } from '../../models/subscription.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', nullable: true })
  username!: string | null;

  @Column({ type: 'varchar', nullable: true, unique: true })
  email!: string | null;

  @Column({ type: 'varchar', nullable: true })
  password!: string | null;

  @Column({ type: 'bigint', nullable: true })
  phone!: string | null;

  @Column({ name: 'role_id', type: 'integer' })
  roleId!: number;

  @ManyToOne(() => UserRole, (role) => role.users, { nullable: false })
  @JoinColumn({ name: 'role_id' })
  role!: Relation<UserRole>;

  @OneToMany(() => Company, (company) => company.user)
  companies!: Relation<Company[]>;

  @OneToMany(() => Rating, (rating) => rating.user)
  ratings!: Relation<Rating[]>;

  @OneToMany(() => Subscription, (subscription) => subscription.user)
  subscriptions!: Relation<Subscription[]>;
}
