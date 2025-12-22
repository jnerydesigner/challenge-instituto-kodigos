import { generateCuid } from '@root/utils/generate-cuid.util';

export enum WorkOrderStatusEnum {
  OPEN = 'OPEN',
  DONE = 'DONE',
}

export class WorkOrderEntity {
  id?: string;
  userId: string;
  description: string;
  status: WorkOrderStatusEnum;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    userId: string,
    description: string,
    status: WorkOrderStatusEnum,
    createdAt: Date,
    updatedAt: Date,
    id?: string,
  ) {
    this.userId = userId;
    this.description = description;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.id = id;
  }

  static create(userId: string, description: string) {
    const id = generateCuid();
    return new WorkOrderEntity(
      userId,
      description,
      WorkOrderStatusEnum.OPEN,
      new Date(),
      new Date(),
      id,
    );
  }

  markAsDone() {
    this.status = WorkOrderStatusEnum.DONE;
    this.updatedAt = new Date();
  }
}
