export type WorkOrderStatus = 'OPEN' | 'DONE';

export class WorkOrderEntity {
  id?: number;
  userId: number;
  description: string;
  status: WorkOrderStatus;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    userId: number,
    description: string,
    status: WorkOrderStatus,
    createdAt: Date,
    updatedAt: Date,
    id?: number,
  ) {
    this.userId = userId;
    this.description = description;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.id = id;
  }

  static create(userId: number, description: string) {
    return new WorkOrderEntity(
      userId,
      description,
      'OPEN',
      new Date(),
      new Date(),
    );
  }

  markAsDone() {
    this.status = 'DONE';
    this.updatedAt = new Date();
  }
}
