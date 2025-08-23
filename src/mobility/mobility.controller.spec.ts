import { Test, TestingModule } from '@nestjs/testing';
import { MobilityController } from './mobility.controller';
import { MobilityService } from './mobility.service';

describe('MobilityController', () => {
  let controller: MobilityController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MobilityController],
      providers: [MobilityService],
    }).compile();

    controller = module.get<MobilityController>(MobilityController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
