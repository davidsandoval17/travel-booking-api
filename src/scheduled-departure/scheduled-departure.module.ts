import { Module } from '@nestjs/common';
import { ScheduledDepartureService } from './scheduled-departure.service';
import { ScheduledDepartureController } from './scheduled-departure.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduledDeparture } from './entities/scheduled-departure.entity';
import { Boarding } from 'src/boarding/entities/boarding.entity';
import { Product } from 'src/product/entities/product.entity';
import { Mobility } from 'src/mobility/entities/mobility.entity';
import { OrderDetail } from 'src/order-detail/entities/order-detail.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ScheduledDeparture,
      Boarding,
      Product,
      Mobility,
      OrderDetail,
    ]),
  ],
  controllers: [ScheduledDepartureController],
  providers: [ScheduledDepartureService],
})
export class ScheduledDepartureModule {}
