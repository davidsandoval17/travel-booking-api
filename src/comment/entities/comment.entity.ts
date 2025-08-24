import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { IComment } from './comment.interface';
import { Product } from 'src/product/entities/product.entity';
import { User } from 'src/user/entities/user.entity';

@Entity()
export class Comment extends BaseEntity implements IComment {
  @Column({ type: 'text' })
  content: string;

  @ManyToOne(() => Comment, (comment) => comment.comments, { nullable: true })
  @JoinColumn({ name: 'parent_comment_id' })
  parentComment: Comment | null;

  @ManyToOne(() => Product, (product) => product.comments)
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @ManyToOne(() => User, (user) => user.comments)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => Comment, (comment) => comment.parentComment)
  comments: Comment[];
}
