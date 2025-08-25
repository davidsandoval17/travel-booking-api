import * as path from 'path';
import { DataSource, DataSourceOptions } from 'typeorm';
import { runSeeders } from 'typeorm-extension';
import ResourceSeeder from './seeds/resource.seeder';
import UserSeeder from './seeds/user.seeder';
import ProductCategorySeeder from './seeds/product-category.seeder';
import BoardingSeeder from './seeds/boarding.seeder';
import MobilitySeeder from './seeds/mobility.seeder';
import ProductSeeder from './seeds/product.seeder';
import CommentSeeder from './seeds/coment.seeder';
import OrderSeeder from './seeds/order.seeder';
import OrderDetailSeeder from './seeds/order-detail.seeder';
import ScheduledDepartureSeeder from './seeds/scheduled-departure.seeder';
import RatingSeeder from './seeds/rating.seeder';

const init = async () => {
  const options: DataSourceOptions = {
    type: 'mysql',
    database: 'travel_booking_db',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: '',
    entities: [path.resolve(__dirname, '../**/*.entity.{js,ts}')],
  };

  const dataSource = new DataSource(options);
  await dataSource.initialize();

  void runSeeders(dataSource, {
    factories: ['src/database/factories/**/*{.ts,.js}'],
    seeds: [
      ResourceSeeder,
      ProductCategorySeeder,
      BoardingSeeder,
      MobilitySeeder,
      ProductSeeder,
      UserSeeder,
      CommentSeeder,
      ScheduledDepartureSeeder,
      OrderSeeder,
      OrderDetailSeeder,
      RatingSeeder,
    ],
  });
};

void init();
