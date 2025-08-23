import { Module } from '@nestjs/common';
import { ScheduledDepartureService } from './scheduled-departure.service';
import { ScheduledDepartureController } from './scheduled-departure.controller';

@Module({
  controllers: [ScheduledDepartureController],
  providers: [ScheduledDepartureService],
})
export class ScheduledDepartureModule {}
