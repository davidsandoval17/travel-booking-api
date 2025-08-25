import { Order } from 'src/order/entities/order.entity';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(Order, (faker) => {
  const order = new Order();
  order.total = faker.commerce.price({ min: 100, max: 1000, dec: 2 });
  return order;
});
