import { Test, TestingModule } from '@nestjs/testing';
import { ScheduledDepartureService } from './scheduled-departure.service';

describe('ScheduledDepartureService', () => {
  let service: ScheduledDepartureService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScheduledDepartureService],
    }).compile();

    service = module.get<ScheduledDepartureService>(ScheduledDepartureService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
