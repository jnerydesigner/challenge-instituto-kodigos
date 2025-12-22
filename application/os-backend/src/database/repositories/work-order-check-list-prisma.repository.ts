import { WorkOrderChecklistRepository } from '@root/orders/interface/work-order-check-list.repository';
import { PrismaService } from '../prisma/prisma.service';
import {
  OrderGeneralOutput,
  WorkOrderCheckListMapper,
} from '@root/orders/mappers/work-order-check-list.mapper';

export class WorkOrderCheckListPrisma implements WorkOrderChecklistRepository {
  constructor(private readonly prisma: PrismaService) {}
  async findByWorkOrder(workOrderId: string): Promise<OrderGeneralOutput> {
    const workOrderChecklistsExists =
      await this.prisma.workOrderChecklist.findMany({
        where: { workOrderId },
        include: {
          checklistItem: true,
        },
      });

    console.log('Work order checklists found:', workOrderChecklistsExists);
    const order = WorkOrderCheckListMapper.toOrderResponse(
      workOrderChecklistsExists,
    );
    console.log('Mapped order:', order);

    return order;
  }

  async checkItem(id: string, checked: boolean): Promise<boolean> {
    console.log('Checking/unchecking item with id:', id, 'to:', checked);
    const findCheckList = await this.prisma.workOrderChecklist.findFirst({
      where: { id },
    });

    if (!findCheckList) {
      throw new Error(`Work order checklist with id ${id} not found`);
    }

    console.log('Updating checklist item:', id, 'to checked:', findCheckList);

    const isChecked = await this.prisma.workOrderChecklist.update({
      where: { id },
      data: {
        checked,
        updatedAt: new Date(),
      },
    });

    console.log('Updating checklist item:', id, 'to checked:', isChecked);

    if (isChecked.checked === false) {
      return false;
    }

    return true;
  }
}
