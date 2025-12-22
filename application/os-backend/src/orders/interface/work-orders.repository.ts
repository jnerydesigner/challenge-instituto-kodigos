import {
  WorkOrderEntity,
  WorkOrderStatusEnum,
} from '../entities/work-order.entity';

export interface WorkOrdersRepository {
  findAll(): Promise<WorkOrderEntity[]>;
  findById(id: string): Promise<WorkOrderEntity | null>;
  findByUser(userId: string): Promise<WorkOrderEntity[]>;

  create(userId: string, description: string): Promise<WorkOrderEntity>;

  updateStatus(
    id: string,
    status: WorkOrderStatusEnum,
  ): Promise<WorkOrderEntity>;
}

export const WORK_ORDERS_REPOSITORY = 'WORK_ORDERS_REPOSITORY';
