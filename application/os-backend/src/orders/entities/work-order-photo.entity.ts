import { generateCuid } from '@root/utils/generate-cuid.util';

export class WorkOrderPhotoEntity {
  id?: string;
  workOrderId: string;
  url: string;
  createdAt: Date;

  constructor(workOrderId: string, url: string, createdAt: Date, id?: string) {
    this.workOrderId = workOrderId;
    this.url = url;
    this.createdAt = createdAt;
    this.id = id;
  }

  static create(workOrderId: string, url: string) {
    const id = generateCuid();
    return new WorkOrderPhotoEntity(workOrderId, url, new Date(), id);
  }
}
