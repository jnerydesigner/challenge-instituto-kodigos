import { generateCuid } from '@root/utils/generate-cuid.util';

export class ChecklistItemEntity {
  id?: string;
  title: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    title: string,
    isActive: boolean,
    id?: string,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    this.title = title;
    this.isActive = isActive;
    this.id = id;
    this.createdAt = createdAt || new Date();
    this.updatedAt = updatedAt || new Date();
  }

  static create(title: string) {
    const id = generateCuid();
    const isActive = true;
    return new ChecklistItemEntity(title, isActive, id, new Date(), new Date());
  }

  static reconstruct(
    title: string,
    isActive: boolean,
    id?: string,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    return new ChecklistItemEntity(title, isActive, id, createdAt, updatedAt);
  }

  deactivate() {
    this.isActive = false;
  }

  activate() {
    this.isActive = true;
  }
}
