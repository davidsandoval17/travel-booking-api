import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { Coords } from 'src/common/types/coords.type';

/**
 * Representa un punto de embarque para salidas programadas.
 */
export interface IBoarding extends IBaseEntity {
  /** Nombre del punto de embarque */
  name: string;
  /** Dirección del punto de embarque */
  address: string;
  /** Referencia del punto de embarque */
  reference: string;
  /** Coordenadas geográficas */
  coordinates: Coords;
}
