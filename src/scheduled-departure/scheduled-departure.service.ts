import { Injectable } from '@nestjs/common';
import { CreateScheduledDepartureDto } from './dto/create-scheduled-departure.dto';
import { UpdateScheduledDepartureDto } from './dto/update-scheduled-departure.dto';

@Injectable()
export class ScheduledDepartureService {
  create(createScheduledDepartureDto: CreateScheduledDepartureDto) {
    return 'This action adds a new scheduledDeparture';
  }

  findAll() {
    return `This action returns all scheduledDeparture`;
  }

  findOne(id: number) {
    return `This action returns a #${id} scheduledDeparture`;
  }

  update(id: number, updateScheduledDepartureDto: UpdateScheduledDepartureDto) {
    return `This action updates a #${id} scheduledDeparture`;
  }

  remove(id: number) {
    return `This action removes a #${id} scheduledDeparture`;
  }
}
