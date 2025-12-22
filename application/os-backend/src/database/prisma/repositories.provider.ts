import { Provider } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import {
  USER_REPOSITORY,
  UsersRepository,
} from '@root/user/interfaces/users.repository';
import { UserPrismaRepository } from '../repositories/user-prisma.repository';
import { WORK_ORDERS_REPOSITORY } from '@root/orders/interface/work-orders.repository';
import { WorkOrderPrismaRepository } from '../repositories/work-order-prisma.repository';
import { CHECKLIST_ITEMS_REPOSITORY } from '@root/orders/interface/check-list-items.repository';
import { CheckListItemPrismaRepository } from '../repositories/check-list-item-prisma.repository';
import { WORK_ORDER_CHECKLIST_REPOSITORY } from '@root/orders/interface/work-order-check-list.repository';
import { WorkOrderCheckListPrisma } from '../repositories/work-order-check-list-prisma.repository';

export const prismaRepositoriesProviders: Provider[] = [
  {
    provide: USER_REPOSITORY,
    useFactory: (prisma: PrismaService): UsersRepository => {
      return new UserPrismaRepository(prisma);
    },
    inject: [PrismaService],
  },
  {
    provide: WORK_ORDERS_REPOSITORY,
    useFactory: (prisma: PrismaService) => {
      return new WorkOrderPrismaRepository(prisma);
    },
    inject: [PrismaService],
  },
  {
    provide: CHECKLIST_ITEMS_REPOSITORY,
    useFactory: (prisma: PrismaService) => {
      return new CheckListItemPrismaRepository(prisma);
    },
    inject: [PrismaService],
  },
  {
    provide: WORK_ORDER_CHECKLIST_REPOSITORY,
    useFactory: (prisma: PrismaService) => {
      return new WorkOrderCheckListPrisma(prisma);
    },
    inject: [PrismaService],
  },
];
