/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { WorkOrderStatusEnum } from './../entities/work-order.entity';
import { WorkOrder } from '@prisma/client';
import { WorkOrderEntity } from '../entities/work-order.entity';

export class WorkOrderMapper {
  static toPersistent(entity: WorkOrderEntity): WorkOrder {
    return {
      id: entity.id ?? '',
      userId: entity.userId,
      description: entity.description,
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  static toDomain(model: WorkOrder): WorkOrderEntity {
    return new WorkOrderEntity(
      model.userId,
      model.description,
      WorkOrderStatusEnum[model.status],
      model.createdAt,
      model.updatedAt,
      model.id,
    );
  }
}
