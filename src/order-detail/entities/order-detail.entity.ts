import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { IOrderDetail, IPassenger } from './order-detail.interface';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';
import { Order } from 'src/order/entities/order.entity';

export class Passenger implements IPassenger {
  email: string;
  name: string;
  birthDate: Date;
  phone: string;
  documentNumber: string;
}

@Entity()
export class OrderDetail extends BaseEntity implements IOrderDetail {
  @ManyToOne(() => Order, (order) => order.orderDetails)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(
    () => ScheduledDeparture,
    (scheduledDeparture) => scheduledDeparture.orderDetails,
    { onDelete: 'CASCADE' },
  )
  @JoinColumn({ name: 'scheduled_departure_id' })
  scheduledDeparture: ScheduledDeparture;

  @Column({ type: 'json', nullable: false })
  passenger: Passenger;
}
