import { User } from 'src/user/entities/user.entity';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as bcrypt from 'bcrypt';
import { userAdminMock, userClientMock } from '../mocks/user.mock';

export default class UserSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<void> {
    console.log('Seeding users...');
    const repository = dataSource.getRepository(User);

    await repository.insert([
      {
        ...userAdminMock,
        passwordHash: await bcrypt.hash(userAdminMock.passwordHash, 10),
      },
      {
        ...userClientMock,
        passwordHash: await bcrypt.hash(userClientMock.passwordHash, 10),
      },
    ]);

    const userFactory = factoryManager.get(User);
    await userFactory.saveMany(2);
    console.log('Users seeded... ✅');
  }
}
