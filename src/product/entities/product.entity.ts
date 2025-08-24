import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { IProduct } from './product.interface';
import { BaseEntity } from 'src/common/entities/base.entity';
import { ProductType } from '../enum/product-type.enum';
import { ProductCategory } from 'src/product-category/entities/product-category.entity';
import { Resource } from 'src/resource/entities/resource.entity';
import { Comment } from 'src/comment/entities/comment.entity';
import { Rating } from 'src/rating/entities/rating.entity';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';

@Entity()
export class Product extends BaseEntity implements IProduct {
  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: string;

  @Column({
    name: 'discount_amount',
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  discountAmount: string | null;

  @Column({
    type: 'enum',
    enum: ProductType,
  })
  type: ProductType;

  @ManyToOne(() => ProductCategory, (category) => category.products, {
    nullable: true,
  })
  @JoinColumn({ name: 'category_id' })
  category: ProductCategory;

  @ManyToOne(() => Resource, (resource) => resource.products, {
    nullable: true,
  })
  @JoinColumn({ name: 'thumbnail_id' })
  thumbnail: Resource;

  @OneToMany(() => Comment, (comment) => comment.product, {
    cascade: true,
  })
  comments: Comment[];

  @OneToMany(() => Rating, (rating) => rating.product, {
    cascade: true,
  })
  ratings: Rating[];

  @OneToMany(
    () => ScheduledDeparture,
    (scheduledDeparture) => scheduledDeparture.boarding,
  )
  scheduledDepartures: ScheduledDeparture[];
}
