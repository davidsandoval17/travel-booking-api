import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { IOrder } from 'src/order/entities/order.interface';
import { User } from 'src/user/entities/user.entity';
import { OrderDetail } from 'src/order-detail/entities/order-detail.entity';

@Entity()
export class Order extends BaseEntity implements IOrder {
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: string;

  @ManyToOne(() => User, (user) => user.orders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => OrderDetail, (orderDetail) => orderDetail.order)
  orderDetails: OrderDetail[];
}
