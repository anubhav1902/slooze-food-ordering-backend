import {
  Controller,
  Get,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import { RestaurantsService } from './restaurants.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('restaurants')
@UseGuards(JwtAuthGuard)
export class RestaurantsController {
  constructor(
    private readonly restaurantsService: RestaurantsService,
  ) {}

  @Get()
  getAll(@Req() req) {
    return this.restaurantsService.getAllRestaurants(
      req.user.country,
    );
  }

  @Get(':id/menu')
  getMenu(@Param('id') id: string, @Req() req) {
    return this.restaurantsService.getRestaurantMenu(
      id,
      req.user.country,
    );
  }
}