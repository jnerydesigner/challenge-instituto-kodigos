export class WorkOrderPhotoEntity {
  id?: number;
  workOrderId: number;
  url: string;
  createdAt: Date;

  constructor(workOrderId: number, url: string, createdAt: Date, id?: number) {
    this.workOrderId = workOrderId;
    this.url = url;
    this.createdAt = createdAt;
    this.id = id;
  }

  static create(workOrderId: number, url: string) {
    return new WorkOrderPhotoEntity(workOrderId, url, new Date());
  }
}
