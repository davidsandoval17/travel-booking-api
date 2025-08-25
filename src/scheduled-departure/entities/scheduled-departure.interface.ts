import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { ScheduledDepartureStatus } from '../enum/scheduled-departure-type.enum';
import { IBoarding } from 'src/boarding/entities/boarding.interface';
import { IProduct } from 'src/product/entities/product.interface';
import { IMobility } from 'src/mobility/entities/mobility.interface';

/**
 * Representa una salida programada de un viaje.
 * Incluye información sobre el embarque, producto, movilidad, fechas y capacidad.
 */
export interface IScheduledDeparture extends IBaseEntity {
  /** Embarque asociado a la salida */
  boarding: IBoarding;
  /** Producto asociado a la salida */
  product: IProduct;
  /** Movilidad utilizada en la salida */
  mobility: IMobility;
  /** Fecha de salida */
  departureDate: string;
  /** Hora de salida */
  departureTime: string;
  /** Capacidad total */
  totalCapacity: number;
  /** Capacidad disponible */
  availableCapacity: number;
  /** Estado de la salida programada */
  status: ScheduledDepartureStatus;
}
