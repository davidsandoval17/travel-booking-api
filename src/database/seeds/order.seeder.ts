import { Order } from 'src/order/entities/order.entity';
import { User } from 'src/user/entities/user.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { userClientMock } from '../mocks/user.mock';
import { UserRole } from 'src/user/enum/user.role.enum';

export default class OrderSeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding orders...');
    const orderRepository = dataSource.getRepository(Order);
    const userRepository = dataSource.getRepository(User);
    const userClient = (await userRepository.findOne({
      where: { email: userClientMock.email },
    })) as User;
    await orderRepository.insert([
      {
        total: '100.00',
        user: userClient,
      },
    ]);
    const users = await userRepository.find();
    const orderFactory = factoryManager.get(Order);
    for (const user of users) {
      if (user.role === UserRole.CLIENT) {
        await orderFactory.saveMany(2, { user });
      }
    }
    console.log('Order seeded... ✅');
  }
}
