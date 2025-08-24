import { User } from 'src/user/entities/user.entity';
import { UserRole } from 'src/user/enum/user.role.enum';
import { setSeederFactory } from 'typeorm-extension';
import * as bcrypt from 'bcrypt';

export default setSeederFactory(User, async (faker) => {
  const user = new User();
  const passwordHash: string = await bcrypt.hash('p@55w0rd', 10);
  user.name = faker.person.firstName();
  user.email = faker.internet.email();
  user.avatar = faker.image.avatar();
  user.passwordHash = passwordHash;
  user.role = faker.helpers.arrayElement([UserRole.ADMIN, UserRole.CLIENT]);
  return user;
});
