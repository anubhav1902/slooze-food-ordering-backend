import {
  Controller,
  Get,
  Patch,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
  ) {}

  @Post('checkout')
  @Roles('ADMIN', 'MANAGER')
  checkout(@Req() req) {
    return this.ordersService.checkout(req.user.sub);
  }

  @Get()
  findAll(@Req() req) {
    return this.ordersService.findAll(req.user.sub);
  }

  @Patch(':id/cancel')
  @Roles('ADMIN', 'MANAGER')
  cancel(@Param('id') id: string) {
    return this.ordersService.cancel(id);
  }
}