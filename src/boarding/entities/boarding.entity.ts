import { BaseEntity } from 'src/common/entities/base.entity';
import { Column, Entity, OneToMany } from 'typeorm';
import { IBoarding } from './boarding.interface';
import { Coords } from 'src/common/types/coords.type';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';

@Entity()
export class Boarding extends BaseEntity implements IBoarding {
  @Column()
  name: string;

  @Column()
  address: string;

  @Column({ type: 'text' })
  reference: string;

  @Column({ type: 'json' })
  coordinates: Coords;

  @OneToMany(
    () => ScheduledDeparture,
    (scheduledDeparture) => scheduledDeparture.boarding,
  )
  scheduledDepartures: ScheduledDeparture[];
}
