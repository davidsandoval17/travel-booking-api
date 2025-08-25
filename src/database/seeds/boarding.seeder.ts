import { Boarding } from 'src/boarding/entities/boarding.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import {
  boardingLaMarinaMock,
  boardingSanborjaMock,
} from '../mocks/boarding.mock';

export default class BoardingSeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding boarding...');
    const repository = dataSource.getRepository(Boarding);
    await repository.insert([boardingSanborjaMock, boardingLaMarinaMock]);
    const boardingFactory = factoryManager.get(Boarding);
    await boardingFactory.saveMany(2);
    console.log('Boarding seeded... ✅');
  }
}
