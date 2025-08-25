import { ProductCategory } from 'src/product-category/entities/product-category.entity';
import { Product } from 'src/product/entities/product.entity';
import { ProductType } from 'src/product/enum/product-type.enum';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class ProductSeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding products...');
    const productCategoryRepository = dataSource.getRepository(ProductCategory);
    const productRepository = dataSource.getRepository(Product);
    const categories = await productCategoryRepository.find();
    await productRepository.insert([
      {
        category: categories[0], // FULL DAYS
        name: 'Full day - Chicama',
        description: 'A full day tour in Chicama',
        price: '150.00',
        discountAmount: '90.00',
        type: ProductType.TOUR,
      },
      {
        category: categories[1], // VIAJES
        name: 'Viaje a Cusco',
        description: 'A trip to Cusco',
        price: '300.00',
        discountAmount: null,
        type: ProductType.TRAVEL_PACKAGE,
      },
    ]);
    const productFactory = factoryManager.get(Product);

    for (const category of categories) {
      await productFactory.saveMany(2, { category });
    }

    console.log('Products seeded... ✅');
  }
}
