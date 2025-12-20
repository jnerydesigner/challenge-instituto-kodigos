import { WorkOrderEntity } from '../entities/work-order.entity';

export interface WorkOrdersRepository {
  findAll(): Promise<WorkOrderEntity[]>;
  findById(id: string): Promise<WorkOrderEntity | null>;
  findByUser(userId: string): Promise<WorkOrderEntity[]>;

  create(
    userId: string,
    description: string,
    status: 'OPEN' | 'DONE',
  ): Promise<WorkOrderEntity>;

  updateStatus(id: string, status: 'OPEN' | 'DONE'): Promise<void>;
}

export const WORK_ORDERS_REPOSITORY = 'WORK_ORDERS_REPOSITORY';
