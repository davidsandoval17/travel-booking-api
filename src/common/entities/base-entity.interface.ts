/**
 * Interfaz base para todas las entidades del sistema.
 */
export interface IBaseEntity {
  /** Identificador único */
  id: string;
  /** Fecha de creación */
  createdAt: Date;
  /** Fecha de última actualización */
  updatedAt: Date;
  /** Fecha de eliminación (si aplica) */
  deletedAt: Date | null;
}
