export class WorkOrderChecklistEntity {
  id?: number;
  workOrderId: number;
  checklistItemId: number;
  checked: boolean;

  constructor(
    workOrderId: number,
    checklistItemId: number,
    checked: boolean,
    id?: number,
  ) {
    this.workOrderId = workOrderId;
    this.checklistItemId = checklistItemId;
    this.checked = checked;
    this.id = id;
  }

  static create(workOrderId: number, checklistItemId: number) {
    return new WorkOrderChecklistEntity(workOrderId, checklistItemId, false);
  }

  check() {
    this.checked = true;
  }

  uncheck() {
    this.checked = false;
  }
}
