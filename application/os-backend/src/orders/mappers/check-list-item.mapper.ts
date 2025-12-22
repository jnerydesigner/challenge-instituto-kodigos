import { ChecklistItem } from '@prisma/client';
import { ChecklistItemEntity } from '../entities/check-lits-item.entity';

export class CheckListItemMapper {
  static toPersistency(entity: ChecklistItemEntity): ChecklistItem {
    return {
      id: entity.id ?? '',
      title: entity.title,
      isActive: entity.isActive,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  static toDomain(raw: ChecklistItem): ChecklistItemEntity {
    return new ChecklistItemEntity(
      raw.title,
      raw.isActive,
      raw.id,
      raw.createdAt,
      raw.updatedAt,
    );
  }
}
