import { ProductCategory } from 'src/product-category/entities/product-category.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import {
  productCategoryFullDayMock,
  productCategoryTravelMock,
} from '../mocks/product-category.mock';

export default class ProductCategorySeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding product categories...');
    const repository = dataSource.getRepository(ProductCategory);
    await repository.insert([
      productCategoryFullDayMock,
      productCategoryTravelMock,
    ]);
    const productCategoryFactory = factoryManager.get(ProductCategory);
    await productCategoryFactory.save();
    console.log('Product categories seeded... ✅');
  }
}
