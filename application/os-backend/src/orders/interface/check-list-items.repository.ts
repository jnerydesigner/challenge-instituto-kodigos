import { ChecklistItemEntity } from '../entities/check-lits-item.entity';

export interface ChecklistItemsRepository {
  findAll(): Promise<ChecklistItemEntity[]>;
  findActive(): Promise<ChecklistItemEntity[]>;
  findById(id: string): Promise<ChecklistItemEntity | null>;

  create(title: string, isActive?: boolean): Promise<ChecklistItemEntity>;

  updateStatus(id: string, isActive: boolean): Promise<void>;
}

export const CHECKLIST_ITEMS_REPOSITORY = 'CHECKLIST_ITEMS_REPOSITORY';
