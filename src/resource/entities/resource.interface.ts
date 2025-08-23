import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { ResourceType } from '../enum/resource-type.enum';

/**
 * Representa un recurso multimedia o informativo.
 */
export interface IResource extends IBaseEntity {
  /** Título del recurso */
  title: string;
  /** Descripción del recurso */
  description: string;
  /** URL del recurso */
  url: string;
  /** Tipo de recurso */
  type: ResourceType;
}
