import { WorkOrderChecklistEntity } from '../entities/work-order-check-list.entity';

export interface WorkOrderChecklistRepository {
  findByWorkOrder(workOrderId: string): Promise<WorkOrderChecklistEntity[]>;

  addItem(
    workOrderId: string,
    checklistItemId: string,
  ): Promise<WorkOrderChecklistEntity>;

  checkItem(id: string, checked: boolean): Promise<void>;
}

export const WORK_ORDER_CHECKLIST_REPOSITORY =
  'WORK_ORDER_CHECKLIST_REPOSITORY';
