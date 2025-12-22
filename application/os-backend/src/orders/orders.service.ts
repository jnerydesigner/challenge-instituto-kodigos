import { Inject, Injectable } from '@nestjs/common';
import {
  WORK_ORDERS_REPOSITORY,
  type WorkOrdersRepository,
} from './interface/work-orders.repository';
import { WorkOrderStatusEnum } from './entities/work-order.entity';
import {
  CHECKLIST_ITEMS_REPOSITORY,
  type ChecklistItemsRepository,
} from './interface/check-list-items.repository';
import {
  WORK_ORDER_CHECKLIST_REPOSITORY,
  type WorkOrderChecklistRepository,
} from './interface/work-order-check-list.repository';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(WORK_ORDERS_REPOSITORY)
    private readonly workOrdersRepository: WorkOrdersRepository,
    @Inject(CHECKLIST_ITEMS_REPOSITORY)
    private readonly checklistItemsRepository: ChecklistItemsRepository,
    @Inject(WORK_ORDER_CHECKLIST_REPOSITORY)
    private readonly workOrderChecklistRepository: WorkOrderChecklistRepository,
  ) {}

  async findAll() {
    return this.workOrdersRepository.findAll();
  }

  async createOrder(userId: string, description: string) {
    return this.workOrdersRepository.create(userId, description);
  }

  async updateOrderStatus(id: string, status: WorkOrderStatusEnum) {
    return this.workOrdersRepository.updateStatus(id, status);
  }

  async findAllChecklistItems() {
    return this.checklistItemsRepository.findAll();
  }

  async createChecklistItem(orderId: string, title: string) {
    return this.checklistItemsRepository.create(orderId, title);
  }

  async findWorkerIdList(workerId: string) {
    return this.workOrderChecklistRepository.findByWorkOrder(workerId);
  }

  async findAllActiveChecklist() {
    return this.checklistItemsRepository.findActive();
  }

  async checkOrUncheckItem(id: string, checked: boolean) {
    return this.workOrderChecklistRepository.checkItem(id, checked);
  }
}
