import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { IProduct } from 'src/product/entities/product.interface';
import { IUser } from 'src/user/entities/user.interface';

/**
 * Representa una calificación de un producto por un usuario.
 */
export interface IRating extends IBaseEntity {
  /** Producto calificado */
  product: IProduct;
  /** Usuario que califica */
  user: IUser;
  /** Puntuación otorgada */
  score: number;
}
