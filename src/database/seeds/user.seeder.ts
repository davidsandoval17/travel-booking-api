import { User } from 'src/user/entities/user.entity';
import { UserRole } from 'src/user/enum/user.role.enum';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as bcrypt from 'bcrypt';

export default class UserSeeder implements Seeder {
  public async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<void> {
    // Lógica para crear usuarios de prueba
    console.log('Seeding users...');
    const repository = dataSource.getRepository(User);

    await repository.insert([
      {
        name: 'Admin',
        email: 'admin@example.com',
        passwordHash: await bcrypt.hash('p@55w0rd', 10),
        avatar: 'https://example.com/avatar/admin.png',
        role: UserRole.ADMIN,
      },
      {
        name: 'Client',
        email: 'client@example.com',
        passwordHash: await bcrypt.hash('p@55w0rd', 10),
        avatar: 'https://example.com/avatar/client.png',
        role: UserRole.CLIENT,
      },
    ]);

    const userFactory = factoryManager.get(User);
    await userFactory.saveMany(10);
    console.log('Users seeded... ✅');
  }
}
