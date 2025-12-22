import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { WorkOrderPhotosRepository } from '@root/orders/interface/work-order-photos.repository';
import { WorkOrderPhotoEntity } from '@root/orders/entities/work-order-photo.entity';

@Injectable()
export class PrismaWorkOrderPhotosRepository implements WorkOrderPhotosRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByWorkOrder(workOrderId: string): Promise<WorkOrderPhotoEntity[]> {
    const photos = await this.prisma.workOrderPhoto.findMany({
      where: { workOrderId },
    });
    return photos.map(this.toEntity);
  }

  async addPhoto(
    workOrderId: string,
    url: string,
  ): Promise<WorkOrderPhotoEntity> {
    const photo = await this.prisma.workOrderPhoto.create({
      data: { workOrderId, url },
    });

    return this.toEntity(photo);
  }

  private toEntity(photo: any): WorkOrderPhotoEntity {
    return new WorkOrderPhotoEntity(
      photo.id,
      photo.workOrderId,
      photo.url,
      photo.createdAt,
    );
  }
}
