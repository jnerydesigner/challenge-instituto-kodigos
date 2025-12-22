import { OrderGeneralOutput } from '@root/orders/mappers/work-order-check-list.mapper';

export interface WorkOrderChecklistRepository {
  findByWorkOrder(workOrderId: string): Promise<OrderGeneralOutput>;

  checkItem(id: string, checked: boolean): Promise<boolean>;
}

export const WORK_ORDER_CHECKLIST_REPOSITORY =
  'WORK_ORDER_CHECKLIST_REPOSITORY';
