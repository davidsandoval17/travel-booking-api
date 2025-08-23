import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ScheduledDepartureService } from './scheduled-departure.service';
import { CreateScheduledDepartureDto } from './dto/create-scheduled-departure.dto';
import { UpdateScheduledDepartureDto } from './dto/update-scheduled-departure.dto';

@Controller('scheduled-departure')
export class ScheduledDepartureController {
  constructor(
    private readonly scheduledDepartureService: ScheduledDepartureService,
  ) {}

  @Post()
  create(@Body() createScheduledDepartureDto: CreateScheduledDepartureDto) {
    return this.scheduledDepartureService.create(createScheduledDepartureDto);
  }

  @Get()
  findAll() {
    return this.scheduledDepartureService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.scheduledDepartureService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateScheduledDepartureDto: UpdateScheduledDepartureDto,
  ) {
    return this.scheduledDepartureService.update(
      +id,
      updateScheduledDepartureDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.scheduledDepartureService.remove(+id);
  }
}
