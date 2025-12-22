import {
  WorkOrderEntity,
  WorkOrderStatusEnum,
} from '@root/orders/entities/work-order.entity';
import { WorkOrdersRepository } from '@root/orders/interface/work-orders.repository';
import { PrismaService } from '../prisma/prisma.service';
import { WorkOrderMapper } from '@root/orders/mappers/work-order.mapper';

export class WorkOrderPrismaRepository implements WorkOrdersRepository {
  constructor(private readonly prisma: PrismaService) {}
  async findAll(): Promise<WorkOrderEntity[]> {
    return this.prisma.workOrder.findMany().then((workOrders) => {
      return workOrders.map((workOrder) => WorkOrderMapper.toDomain(workOrder));
    });
  }

  async findById(id: string): Promise<WorkOrderEntity | null> {
    const findOrder = await this.prisma.workOrder.findFirst({
      where: {
        id,
      },
    });

    if (!findOrder) {
      throw new Error('Order not found');
    }
    return WorkOrderMapper.toDomain(findOrder);
  }

  async findByUser(userId: string): Promise<WorkOrderEntity[]> {
    const findUser = await this.prisma.workOrder.findMany({
      where: {
        userId,
      },
    });

    if (!findUser) {
      throw new Error('User not found');
    }

    return findUser.map((workOrder) => WorkOrderMapper.toDomain(workOrder));
  }

  async create(userId: string, description: string): Promise<WorkOrderEntity> {
    console.log('Creating work order for userId:', userId);
    const workOrderEntity = WorkOrderEntity.create(userId, description);
    const workOrderMapper = WorkOrderMapper.toPersistent(workOrderEntity);

    const workOrderCreated = await this.prisma.workOrder.create({
      data: workOrderMapper,
    });
    if (!workOrderCreated) {
      throw new Error('Failed to create work order');
    }

    return WorkOrderMapper.toDomain(workOrderCreated);
  }
  async updateStatus(
    id: string,
    status: WorkOrderStatusEnum,
  ): Promise<WorkOrderEntity> {
    const workOrderUpdated = await this.prisma.workOrder.update({
      where: { id },
      data: { status },
    });
    if (!workOrderUpdated) {
      throw new Error('Failed to update work order');
    }

    return WorkOrderMapper.toDomain(workOrderUpdated);
  }
}
