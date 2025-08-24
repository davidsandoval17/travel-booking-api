import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { IUser } from 'src/user/entities/user.interface';

/**
 * Representa una orden de compra realizada por un usuario.
 */
export interface IOrder extends IBaseEntity {
  /** Total de la orden */
  total: string;
  /** Usuario que realiza la orden */
  user: IUser;
}
