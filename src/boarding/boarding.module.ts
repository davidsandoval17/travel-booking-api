import { Module } from '@nestjs/common';
import { BoardingService } from './boarding.service';
import { BoardingController } from './boarding.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Boarding } from './entities/boarding.entity';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Boarding, ScheduledDeparture])],
  controllers: [BoardingController],
  providers: [BoardingService],
})
export class BoardingModule {}
