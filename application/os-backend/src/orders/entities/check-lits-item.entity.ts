export class ChecklistItemEntity {
  id?: number;
  title: string;
  isActive: boolean;

  constructor(title: string, isActive: boolean, id?: number) {
    this.title = title;
    this.isActive = isActive;
    this.id = id;
  }

  static create(title: string, isActive = true) {
    return new ChecklistItemEntity(title, isActive);
  }

  deactivate() {
    this.isActive = false;
  }

  activate() {
    this.isActive = true;
  }
}
