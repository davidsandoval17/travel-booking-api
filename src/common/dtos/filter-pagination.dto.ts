import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsPositive } from 'class-validator';

export enum OrderEnum {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class FilterPaginationDto {
  @ApiProperty({ required: false, default: 1 })
  @IsOptional()
  @Transform(() => Number)
  @IsInt()
  @IsPositive()
  page: number = 1;

  @ApiProperty({ required: false, default: 10 })
  @IsOptional()
  @Transform(() => Number)
  @IsInt()
  @IsPositive()
  limit: number = 10;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsEnum(OrderEnum)
  sort?: OrderEnum;

  @ApiProperty({ required: false, enum: OrderEnum, default: OrderEnum.DESC })
  @IsOptional()
  @IsEnum(OrderEnum)
  order?: OrderEnum = OrderEnum.ASC;
}
