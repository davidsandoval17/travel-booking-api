import * as path from 'path';
import { DataSource, DataSourceOptions } from 'typeorm';
import { runSeeders } from 'typeorm-extension';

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
    seeds: ['src/database/seeds/**/*{.ts,.js}'],
    factories: ['src/database/factories/**/*{.ts,.js}'],
  });
};

void init();
