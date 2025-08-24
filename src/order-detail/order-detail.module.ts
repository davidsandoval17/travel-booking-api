import { Module } from '@nestjs/common';
import { OrderDetailService } from './order-detail.service';
import { OrderDetailController } from './order-detail.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderDetail } from './entities/order-detail.entity';
import { Order } from 'src/order/entities/order.entity';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrderDetail, Order, ScheduledDeparture])],
  controllers: [OrderDetailController],
  providers: [OrderDetailService],
})
export class OrderDetailModule {}
