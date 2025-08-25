import { Mobility } from 'src/mobility/entities/mobility.entity';
import { MobilityType } from 'src/mobility/enums/movility-type.enum';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class MobilitySeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding mobility...');
    const repository = dataSource.getRepository(Mobility);
    await repository.insert([
      {
        name: 'Bus cama duplex',
        seatNumber: 20,
        type: MobilityType.BUS,
      },
      {
        name: 'Minivan xl',
        seatNumber: 10,
        type: MobilityType.MINIVAN,
      },
    ]);
    const mobilityFactory = factoryManager.get(Mobility);
    await mobilityFactory.saveMany(2);
    console.log('Mobility seeded... ✅');
  }
}
