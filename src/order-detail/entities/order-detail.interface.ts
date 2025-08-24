import { IBaseEntity } from 'src/common/entities/base-entity.interface';
import { IOrder } from 'src/order/entities/order.interface';
import { IScheduledDeparture } from 'src/scheduled-departure/entities/scheduled-departure.interface';

/**
 * Representa un pasajero asociado a un detalle de orden.
 */
export interface IPassenger {
  /** Correo electrónico del pasajero */
  email: string;
  /** Nombre del pasajero */
  name: string;
  /** Fecha de nacimiento del pasajero */
  birthDate: Date;
  /** Número de teléfono del pasajero */
  phone: string;
  /** Número de documento */
  documentNumber: string;
}

/**
 * Representa el detalle de una orden, incluyendo el pasajero y la salida programada.
 */
export interface IOrderDetail extends IBaseEntity {
  /** Orden asociada */
  order: IOrder;
  /** Salida programada asociada */
  scheduledDeparture: IScheduledDeparture;
  /** Pasajero asociado */
  passenger: IPassenger;
}
