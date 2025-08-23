import { PartialType } from '@nestjs/mapped-types';
import { CreateMobilityDto } from './create-mobility.dto';

export class UpdateMobilityDto extends PartialType(CreateMobilityDto) {}
