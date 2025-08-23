import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { MobilityType } from '../enums/movility-type.enum';

/**
 * Representa un vehículo o medio de movilidad.
 */
export interface IMobility extends IBaseEntity {
  /** Número de asiento */
  seatNumber: number;
  /** Tipo de movilidad */
  type: MobilityType;
}
