import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { UserRole } from '../enum/user.role.enum';

/**
 * Representa un usuario del sistema.
 */
export interface IUser extends IBaseEntity {
  /** Nombre del usuario */
  name: string;
  /** Rol del usuario */
  role: UserRole;
  /** Correo electrónico */
  email: string;
  /** Hash de la contraseña */
  password_hash: string;
  /** URL del avatar */
  avatar: string;
}
