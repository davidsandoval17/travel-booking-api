import { IBaseEntity } from 'src/common/entities/base-entity.interface';

/**
 * Representa una categoría de producto.
 */
export interface IProductCategory extends IBaseEntity {
  /** Identificador de la categoría */
  id: string;
  /** Nombre de la categoría */
  name: string;
}
