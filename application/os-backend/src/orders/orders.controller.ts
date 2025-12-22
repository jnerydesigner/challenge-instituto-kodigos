import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { type CreateChecklistItemDto } from './dtos/create-checklist-item.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  async findAll() {
    return this.ordersService.findAll();
  }

  @Post()
  async createOrder(@Body() body: { userId: string; description: string }) {
    return this.ordersService.createOrder(body.userId, body.description);
  }

  @Get('checklist/isActive')
  async findAllActiveChecklist() {
    console.log('Received request to fetch all active checklist items');
    return this.ordersService.findAllActiveChecklist();
  }

  @Patch('checklist/:id/:checked')
  checkList(@Param('id') id: string, @Param('checked') checked: string) {
    const check = checked === 'true';

    console.log(check);
    return this.ordersService.checkOrUncheckItem(id, check);
  }

  @Get('checklist/:id')
  async findAllChecklist(@Param('id') id: string) {
    return this.ordersService.findWorkerIdList(id);
  }

  @Get('checklist-items')
  async findAllChecklistItems() {
    return this.ordersService.findAllChecklistItems();
  }

  @Post('checklist-items')
  async createChecklistItem(@Body() body: CreateChecklistItemDto) {
    console.log('Received request to create checklist item:', body);
    return this.ordersService.createChecklistItem(body.orderId, body.title);
  }
}
