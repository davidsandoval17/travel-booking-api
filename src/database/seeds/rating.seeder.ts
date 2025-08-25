import { Product } from 'src/product/entities/product.entity';
import { Rating } from 'src/rating/entities/rating.entity';
import { User } from 'src/user/entities/user.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class RatingSeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding ratings...');
    const productRepository = dataSource.getRepository(Product);
    const userRepository = dataSource.getRepository(User);

    const products = await productRepository.find();
    const users = await userRepository.find();

    const ratingFactory = factoryManager.get(Rating);

    for (const product of products) {
      for (const user of users) {
        await ratingFactory.saveMany(10, {
          user,
          product,
        });
      }
    }

    console.log('Rating seeded... ✅');
  }
}
