import { IBaseEntity } from './base-entity.interface';

export class BaseEntity implements IBaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}
