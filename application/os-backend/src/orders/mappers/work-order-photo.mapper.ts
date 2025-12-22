import { WorkOrderPhoto } from '@prisma/client';
import { WorkOrderPhotoEntity } from '../entities/work-order-photo.entity';

export class WorkOrderPhotoMapper {
  static toResponse(photo: WorkOrderPhoto) {
    return {
      id: photo.id,
      workOrderId: photo.workOrderId,
      url: photo.url,
      createdAt: photo.createdAt,
    };
  }

  static toPersistent(photoEntity: WorkOrderPhotoEntity): WorkOrderPhoto {
    return {
      id: photoEntity.id ?? '',
      workOrderId: photoEntity.workOrderId,
      url: photoEntity.url,
      createdAt: photoEntity.createdAt,
    };
  }
}
