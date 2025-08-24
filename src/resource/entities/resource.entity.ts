import { BaseEntity } from 'src/common/entities/base.entity';
import { IResource } from './resource.interface';
import { ResourceType } from '../enum/resource-type.enum';
import { Column, Entity, OneToMany } from 'typeorm';
import { Product } from 'src/product/entities/product.entity';

@Entity()
export class Resource extends BaseEntity implements IResource {
  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  url: string;

  @Column({
    type: 'enum',
    enum: ResourceType,
  })
  type: ResourceType;

  @OneToMany(() => Product, (product) => product.thumbnail)
  products: Product[];
}
