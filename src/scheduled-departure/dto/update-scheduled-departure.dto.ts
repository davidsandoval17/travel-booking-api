import { PartialType } from '@nestjs/mapped-types';
import { CreateScheduledDepartureDto } from './create-scheduled-departure.dto';

export class UpdateScheduledDepartureDto extends PartialType(
  CreateScheduledDepartureDto,
) {}
