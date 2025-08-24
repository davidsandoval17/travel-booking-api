import { Column, Entity, ManyToOne, Unique } from 'typeorm';
import { IRating } from './rating.interface';
import { BaseEntity } from 'src/common/entities/base.entity';
import { Product } from 'src/product/entities/product.entity';
import { User } from 'src/user/entities/user.entity';

@Entity()
@Unique(['user', 'product'])
export class Rating extends BaseEntity implements IRating {
  @Column({ type: 'int' })
  score: number;

  @ManyToOne(() => Product, (product) => product.ratings, {
    onDelete: 'CASCADE',
  })
  product: Product;

  @ManyToOne(() => User, (user) => user.ratings, { onDelete: 'CASCADE' })
  user: User;
}
