import { BaseEntity } from 'src/common/entities/base.entity';
import { IUser } from './user.interface';
import { UserRole } from '../enum/user.role.enum';
import { Column, Entity, OneToMany } from 'typeorm';
import { Comment } from 'src/comment/entities/comment.entity';
import { Rating } from 'src/rating/entities/rating.entity';
import { Order } from 'src/order/entities/order.entity';

@Entity()
export class User extends BaseEntity implements IUser {
  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.CLIENT,
  })
  role: UserRole;

  @Column({ unique: true })
  email: string;

  @Column({ name: 'password_hash' })
  passwordHash: string;

  @Column()
  avatar: string;

  @OneToMany(() => Comment, (comment) => comment.user)
  comments: Comment[];

  @OneToMany(() => Rating, (rating) => rating.user)
  ratings: Rating[];

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];
}
