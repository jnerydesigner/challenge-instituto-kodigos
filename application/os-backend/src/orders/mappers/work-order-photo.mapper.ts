import { WorkOrderPhoto } from '@prisma/client';

export class WorkOrderPhotoMapper {
  static toResponse(photo: WorkOrderPhoto) {
    return {
      id: photo.id,
      workOrderId: photo.workOrderId,
      url: photo.url,
      createdAt: photo.createdAt,
    };
  }
}
