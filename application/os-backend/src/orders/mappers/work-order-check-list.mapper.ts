import { WorkOrderChecklist, Prisma } from '@prisma/client';
import { WorkOrderChecklistEntity } from '../entities/work-order-check-list.entity';

export type WorkOrderChecklistWithItem = Prisma.WorkOrderChecklistGetPayload<{
  include: {
    checklistItem: true;
  };
}>;

export class WorkOrderCheckListMapper {
  static toPersistency(entity: WorkOrderChecklistEntity): WorkOrderChecklist {
    return {
      id: entity.id ?? '',
      workOrderId: entity.workOrderId,
      checklistItemId: entity.checklistItemId,
      checked: entity.checked,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  static toResponse(
    workOrderList: WorkOrderChecklist,
  ): WorkOrderChecklistEntity {
    return new WorkOrderChecklistEntity(
      workOrderList.workOrderId,
      workOrderList.checklistItemId,
      workOrderList.checked,
      workOrderList.id,
      workOrderList.createdAt,
      workOrderList.updatedAt,
    );
  }

  static toOrderResponse(
    data: WorkOrderChecklistWithItem[],
  ): OrderGeneralOutput {
    console.log(data);

    const { workOrderId } = data[0];

    console.log('Work Order ID:', workOrderId);

    return {
      order: {
        id: workOrderId,

        checkList: data.map((item) => ({
          id: item.id,
          checked: item.checked,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
          checklistItem: {
            id: item.checklistItem.id,
            title: item.checklistItem.title,
            isActive: item.checklistItem.isActive,
            createdAt: item.checklistItem.createdAt,
            updatedAt: item.checklistItem.updatedAt,
          },
        })),
      },
    };
  }
}

export type OrderGeneralOutput = {
  order: OrderOutput;
};

export type OrderOutput = {
  id: string;
  checkList: CheckListOutput[];
};

export type CheckListOutput = {
  id: string;
  checked: boolean;
  createdAt: Date;
  updatedAt: Date;
  checklistItem: CheckListitem;
};

export type CheckListitem = {
  id: string;
  title: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};
