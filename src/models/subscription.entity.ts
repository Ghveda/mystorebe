import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { User } from './user.entity.js';

@Entity('subscribtion')
export class Subscription {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'boolean', nullable: true })
  active!: boolean | null;

  @Column({ name: 'active_until', type: 'date', nullable: true })
  activeUntil!: string | null;

  @Column({ name: 'created_at', type: 'date', nullable: true })
  createdAt!: string | null;

  @Column({ name: 'updated_at', type: 'date', nullable: true })
  updatedAt!: string | null;

  @Column({ name: 'user_id', type: 'integer' })
  userId!: number;

  @ManyToOne(() => User, (user) => user.subscriptions, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user!: Relation<User>;
}
