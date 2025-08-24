import { Module } from '@nestjs/common';
import { MobilityService } from './mobility.service';
import { MobilityController } from './mobility.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mobility } from './entities/mobility.entity';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mobility, ScheduledDeparture])],
  controllers: [MobilityController],
  providers: [MobilityService],
})
export class MobilityModule {}
