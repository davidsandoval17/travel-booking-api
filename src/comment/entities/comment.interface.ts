import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { IProduct } from 'src/product/entities/product.interface';
import { IUser } from 'src/user/entities/user.interface';

/**
 * Representa un comentario realizado por un usuario.
 */
export interface IComment extends IBaseEntity {
  /** Producto al que pertenece el comentario */
  product: IProduct;
  /** Usuario que realizó el comentario */
  user: IUser;
  /** Comentario padre, si es una respuesta */
  parentComment: IComment | null;
  /** Contenido del comentario */
  content: string;
}
