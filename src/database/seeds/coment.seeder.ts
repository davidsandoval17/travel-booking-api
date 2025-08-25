import { Comment } from 'src/comment/entities/comment.entity';
import { Product } from 'src/product/entities/product.entity';
import { User } from 'src/user/entities/user.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class CommentSeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding comments...');
    const userRepository = dataSource.getRepository(User);
    const productRepository = dataSource.getRepository(Product);
    const commentRepository = dataSource.getRepository(Comment);

    const userAdmin = (await userRepository.findOne({
      where: { name: 'Admin' },
    })) as User;
    const userClient = (await userRepository.findOne({
      where: { name: 'Client' },
    })) as User;
    const productDefault = (await productRepository.findOne({
      where: { name: 'Full day - Chicama' },
    })) as Product;

    await commentRepository.insert([
      {
        content: 'Great service!',
        product: productDefault,
        user: userAdmin,
      },
      {
        content: 'Could be better.',
        product: productDefault,
        user: userClient,
      },
    ]);

    const commentFactory = factoryManager.get(Comment);
    const users = await userRepository.find();
    const products = await productRepository.find();
    for (const user of users) {
      for (const product of products) {
        await commentFactory.saveMany(5, {
          user: user,
          product: product,
        });
      }
    }
    console.log('Comments seeded... ✅');
  }
}
