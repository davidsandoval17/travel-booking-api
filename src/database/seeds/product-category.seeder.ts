import { ProductCategory } from 'src/product-category/entities/product-category.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class ProductCategorySeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding product categories...');
    const repository = dataSource.getRepository(ProductCategory);
    await repository.insert([
      {
        name: 'Full days',
        description: 'Categoría para días completos.',
      },
      {
        name: 'Viajes',
        description: 'Categoría para viajes.',
      },
    ]);
    const productCategoryFactory = factoryManager.get(ProductCategory);
    await productCategoryFactory.saveMany(5);
    console.log('Product categories seeded... ✅');
  }
}
