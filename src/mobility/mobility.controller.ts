import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { MobilityService } from './mobility.service';
import { CreateMobilityDto } from './dto/create-mobility.dto';
import { UpdateMobilityDto } from './dto/update-mobility.dto';

@Controller('mobility')
export class MobilityController {
  constructor(private readonly mobilityService: MobilityService) {}

  @Post()
  create(@Body() createMobilityDto: CreateMobilityDto) {
    return this.mobilityService.create(createMobilityDto);
  }

  @Get()
  findAll() {
    return this.mobilityService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mobilityService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMobilityDto: UpdateMobilityDto,
  ) {
    return this.mobilityService.update(+id, updateMobilityDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mobilityService.remove(+id);
  }
}
