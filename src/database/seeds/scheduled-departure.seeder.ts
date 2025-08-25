import { Boarding } from 'src/boarding/entities/boarding.entity';
import { Mobility } from 'src/mobility/entities/mobility.entity';
import { Product } from 'src/product/entities/product.entity';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';
import { ScheduledDepartureStatus } from 'src/scheduled-departure/enum/scheduled-departure-type.enum';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class ScheduledDepartureSeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding scheduled departures...');
    const scheduledDepartureRepository =
      dataSource.getRepository(ScheduledDeparture);
    const productRepository = dataSource.getRepository(Product);
    const boardingRepository = dataSource.getRepository(Boarding);
    const mobilityRepository = dataSource.getRepository(Mobility);
    const scheduledDepartureFactory = factoryManager.get(ScheduledDeparture);

    const product = (await productRepository.findOne({
      where: { name: 'Full day - Chicama' },
    })) as Product;
    const boarding = (await boardingRepository.findOne({
      where: { name: 'San Borja' },
    })) as Boarding;
    const mobility = (await mobilityRepository.findOne({
      where: { name: 'Bus cama duplex' },
    })) as Mobility;

    await scheduledDepartureRepository.insert([
      {
        departureDate: '2025-12-01',
        departureTime: '10:00',
        totalCapacity: 1,
        availableCapacity: 23,
        status: ScheduledDepartureStatus.SCHEDULED,
        product,
        boarding,
        mobility,
      },
    ]);

    const products = await productRepository.find();
    const mobilities = await mobilityRepository.find();
    const boardings = await boardingRepository.find();

    for (const product of products) {
      for (const mobility of mobilities) {
        for (const boarding of boardings) {
          await scheduledDepartureFactory.saveMany(2, {
            product,
            boarding,
            mobility,
          });
        }
      }
    }
    console.log('Scheduled departures seeded... ✅');
  }
}
