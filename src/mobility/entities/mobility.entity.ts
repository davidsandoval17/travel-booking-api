import { Column, Entity, OneToMany } from 'typeorm';
import { IMobility } from './mobility.interface';
import { BaseEntity } from 'src/common/entities/base.entity';
import { MobilityType } from '../enums/movility-type.enum';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';

@Entity()
export class Mobility extends BaseEntity implements IMobility {
  @Column({ name: 'seat_number', type: 'int' })
  seatNumber: number;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: MobilityType,
  })
  type: MobilityType;

  @OneToMany(
    () => ScheduledDeparture,
    (scheduledDeparture) => scheduledDeparture.boarding,
  )
  scheduledDepartures: ScheduledDeparture[];
}
