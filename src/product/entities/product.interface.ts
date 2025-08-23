import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { ProductType } from '../enum/product-type.enum';
import { IResource } from 'src/resource/entities/resource.interface';
import { IProductCategory } from 'src/product-category/entities/product-category.interface';

/**
 * Representa un producto disponible para la venta.
 */
export interface IProduct extends IBaseEntity {
  /** Nombre del producto */
  name: string;
  /** Descripción del producto */
  description: string;
  /** Precio del producto */
  price: number;
  /** Monto de descuento (si aplica) */
  discountAmount: number | null;
  /** Tipo de producto */
  type: ProductType;
  /** Categoría del producto */
  category: IProductCategory;
  /** Imagen miniatura */
  thumbnail: IResource;
}
