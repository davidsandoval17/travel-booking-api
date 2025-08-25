import { UserRole } from 'src/user/enum/user.role.enum';

export const userAdminMock = {
  name: 'Admin',
  email: 'admin@example.com',
  passwordHash: 'p@55w0rd',
  avatar: 'https://example.com/avatar/admin.png',
  role: UserRole.ADMIN,
};

export const userClientMock = {
  name: 'Client',
  email: 'client@example.com',
  passwordHash: 'p@55w0rd',
  avatar: 'https://example.com/avatar/client.png',
  role: UserRole.CLIENT,
};
