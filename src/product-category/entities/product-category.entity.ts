import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { IProductCategory } from './product-category.interface';
import { Product } from 'src/product/entities/product.entity';

@Entity()
export class ProductCategory extends BaseEntity implements IProductCategory {
  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];
}
