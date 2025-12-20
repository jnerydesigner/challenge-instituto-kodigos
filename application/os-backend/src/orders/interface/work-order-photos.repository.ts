import { WorkOrderPhotoEntity } from '../entities/work-order-photo.entity';

export interface WorkOrderPhotosRepository {
  findByWorkOrder(workOrderId: string): Promise<WorkOrderPhotoEntity[]>;

  addPhoto(workOrderId: string, url: string): Promise<WorkOrderPhotoEntity>;
}

export const WORK_ORDER_PHOTOS_REPOSITORY = 'WORK_ORDER_PHOTOS_REPOSITORY';
