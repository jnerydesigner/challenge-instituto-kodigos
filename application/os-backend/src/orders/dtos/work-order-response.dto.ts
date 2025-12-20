export interface WorkOrderResponseDto {
  id: string;
  userId: string;
  description: string;
  status: 'OPEN' | 'DONE';
  createdAt: Date;
  updatedAt: Date;
}
