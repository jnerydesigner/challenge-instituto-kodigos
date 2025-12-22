import { ChecklistItemEntity } from '@root/orders/entities/check-lits-item.entity';
import { ChecklistItemsRepository } from '@root/orders/interface/check-list-items.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CheckListItemMapper } from '@root/orders/mappers/check-list-item.mapper';
import { WorkOrderChecklistEntity } from '@root/orders/entities/work-order-check-list.entity';
import { WorkOrderCheckListMapper } from '@root/orders/mappers/work-order-check-list.mapper';

export class CheckListItemPrismaRepository implements ChecklistItemsRepository {
  constructor(private readonly prisma: PrismaService) {}
  async findAll(): Promise<ChecklistItemEntity[]> {
    const checklistItems = await this.prisma.checklistItem.findMany();
    return checklistItems.map((item) => {
      return ChecklistItemEntity.reconstruct(
        item.title,
        item.isActive,
        item.id,
        item.createdAt,
        item.updatedAt,
      );
    });
  }
  async findActive(): Promise<ChecklistItemEntity[]> {
    const activeItems = await this.prisma.checklistItem.findMany({
      where: { isActive: true },
    });

    console.log(activeItems);

    return activeItems.map((item) => CheckListItemMapper.toDomain(item));
  }
  async findById(id: string): Promise<ChecklistItemEntity | null> {
    const item = await this.prisma.checklistItem.findUnique({
      where: { id },
    });
    if (!item) return null;
    return ChecklistItemEntity.reconstruct(
      item.title,
      item.isActive,
      item.id,
      item.createdAt,
      item.updatedAt,
    );
  }
  async create(orderId: string, title: string): Promise<ChecklistItemEntity> {
    return this.prisma.$transaction(async (tx) => {
      // ✅ 1. Verifica se a OS existe
      const workOrderExists = await tx.workOrder.findUnique({
        where: { id: orderId },
      });

      if (!workOrderExists) {
        throw new Error(`Work order ${orderId} does not exist`);
      }

      // ✅ 2. Verifica se checklist já existe
      const existingChecklistItem = await tx.checklistItem.findFirst({
        where: { title },
      });

      if (existingChecklistItem) {
        throw new Error('Checklist already exists');
      }

      // ✅ 3. Cria checklist
      const checklistItemEntity = ChecklistItemEntity.create(title);

      const checklistItemCreated = await tx.checklistItem.create({
        data: CheckListItemMapper.toPersistency(checklistItemEntity),
      });

      // ✅ 4. Vincula checklist à OS
      const workOrderChecklistEntity = WorkOrderChecklistEntity.create(
        orderId,
        checklistItemCreated.id,
      );

      await tx.workOrderChecklist.create({
        data: WorkOrderCheckListMapper.toPersistency(workOrderChecklistEntity),
      });

      return ChecklistItemEntity.reconstruct(
        checklistItemCreated.title,
        checklistItemCreated.isActive,
        checklistItemCreated.id,
        checklistItemCreated.createdAt,
        checklistItemCreated.updatedAt,
      );
    });
  }

  async updateStatus(id: string, isActive: boolean): Promise<void> {
    const status = isActive ? true : false;
    const updateStatus = await this.prisma.checklistItem.update({
      where: { id },
      data: { isActive: status },
    });

    if (!updateStatus) {
      throw new Error('Failed to update checklist item status');
    }

    return;
  }
}
