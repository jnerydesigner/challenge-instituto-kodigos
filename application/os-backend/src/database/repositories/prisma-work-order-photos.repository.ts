import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { WorkOrderPhotosRepository } from '@root/orders/interface/work-order-photos.repository';
import { WorkOrderPhotoEntity } from '@root/orders/entities/work-order-photo.entity';
import { WorkOrderPhotoMapper } from '@root/orders/mappers/work-order-photo.mapper';

@Injectable()
export class PrismaWorkOrderPhotosRepository implements WorkOrderPhotosRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByWorkOrder(workOrderId: string): Promise<WorkOrderPhotoEntity[]> {
    const photos = await this.prisma.workOrderPhoto.findMany({
      where: { workOrderId },
    });
    return photos.map((photo) => WorkOrderPhotoMapper.toResponse(photo));
  }

  async addPhoto(
    workOrderId: string,
    url: string,
  ): Promise<WorkOrderPhotoEntity> {
    const workrOrderPhotoEntity = WorkOrderPhotoEntity.create(workOrderId, url);
    const workerPhotoMapper = WorkOrderPhotoMapper.toPersistent(
      workrOrderPhotoEntity,
    );
    const photo = await this.prisma.workOrderPhoto.create({
      data: workerPhotoMapper,
    });

    return WorkOrderPhotoMapper.toResponse(photo);
  }
}
