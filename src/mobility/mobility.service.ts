import { Injectable } from '@nestjs/common';
import { CreateMobilityDto } from './dto/create-mobility.dto';
import { UpdateMobilityDto } from './dto/update-mobility.dto';

@Injectable()
export class MobilityService {
  create(createMobilityDto: CreateMobilityDto) {
    return 'This action adds a new mobility';
  }

  findAll() {
    return `This action returns all mobility`;
  }

  findOne(id: number) {
    return `This action returns a #${id} mobility`;
  }

  update(id: number, updateMobilityDto: UpdateMobilityDto) {
    return `This action updates a #${id} mobility`;
  }

  remove(id: number) {
    return `This action removes a #${id} mobility`;
  }
}
