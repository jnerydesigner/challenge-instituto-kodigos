import { generateCuid } from '@root/utils/generate-cuid.util';

export class WorkOrderChecklistEntity {
  id?: string;
  workOrderId: string;
  checklistItemId: string;
  checked: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    workOrderId: string,
    checklistItemId: string,
    checked: boolean,
    id?: string,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    this.workOrderId = workOrderId;
    this.checklistItemId = checklistItemId;
    this.checked = checked;
    this.id = id;
    this.createdAt = createdAt || new Date();
    this.updatedAt = updatedAt || new Date();
  }

  static create(workOrderId: string, checklistItemId: string) {
    const id = generateCuid();
    return new WorkOrderChecklistEntity(
      workOrderId,
      checklistItemId,
      false,
      id,
      new Date(),
      new Date(),
    );
  }

  check() {
    this.checked = true;
  }

  uncheck() {
    this.checked = false;
  }
}
