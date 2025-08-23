import { Test, TestingModule } from '@nestjs/testing';
import { ScheduledDepartureController } from './scheduled-departure.controller';
import { ScheduledDepartureService } from './scheduled-departure.service';

describe('ScheduledDepartureController', () => {
  let controller: ScheduledDepartureController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScheduledDepartureController],
      providers: [ScheduledDepartureService],
    }).compile();

    controller = module.get<ScheduledDepartureController>(
      ScheduledDepartureController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
