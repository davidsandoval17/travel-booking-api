import { OrderDetail } from 'src/order-detail/entities/order-detail.entity';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(OrderDetail, (faker) => {
  const orderDetail = new OrderDetail();
  orderDetail.passenger = {
    name: faker.person.firstName(),
    birthDate: faker.date.birthdate(),
    documentNumber: faker.string.alphanumeric(8),
    email: faker.internet.email(),
    phone: faker.phone.number(),
  };
  return orderDetail;
});
