import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { IScheduledDeparture } from './scheduled-departure.interface';
import { ScheduledDepartureStatus } from '../enum/scheduled-departure-type.enum';
import { Boarding } from 'src/boarding/entities/boarding.entity';
import { Product } from 'src/product/entities/product.entity';
import { Mobility } from 'src/mobility/entities/mobility.entity';
import { OrderDetail } from 'src/order-detail/entities/order-detail.entity';

@Entity()
export class ScheduledDeparture
  extends BaseEntity
  implements IScheduledDeparture
{
  @Column({ name: 'departure_date', type: 'date' })
  departureDate: string;

  @Column({ name: 'departure_time', type: 'time' })
  departureTime: string;

  @Column({ name: 'total_capacity' })
  totalCapacity: number;

  @Column({ name: 'available_capacity' })
  availableCapacity: number;

  @Column({
    type: 'enum',
    enum: ScheduledDepartureStatus,
    default: ScheduledDepartureStatus.SCHEDULED,
  })
  status: ScheduledDepartureStatus;

  @ManyToOne(() => Boarding, (boarding) => boarding.scheduledDepartures, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'boarding_id' })
  boarding: Boarding;

  @ManyToOne(() => Product, (product) => product.scheduledDepartures, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @ManyToOne(() => Mobility, (mobility) => mobility.scheduledDepartures, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'mobility_id' })
  mobility: Mobility;

  @OneToMany(() => OrderDetail, (orderDetail) => orderDetail.scheduledDeparture)
  orderDetails: OrderDetail[];
}
