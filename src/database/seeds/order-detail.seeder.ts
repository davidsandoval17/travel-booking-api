import { Order } from 'src/order/entities/order.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { OrderDetail } from 'src/order-detail/entities/order-detail.entity';
import { ScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.entity';

export default class OrderDetailSeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding order details...');
    const orderRepository = dataSource.getRepository(Order);
    const scheduledDepartureRepository =
      dataSource.getRepository(ScheduledDeparture);
    const orders = await orderRepository.find();
    const scheduledDepartures = await scheduledDepartureRepository.find();
    const orderDetailFactory = factoryManager.get(OrderDetail);
    for (const order of orders) {
      for (const scheduledDeparture of scheduledDepartures) {
        await orderDetailFactory.saveMany(1, { order, scheduledDeparture });
      }
    }
    console.log('Order details seeded... ✅');
  }
}
