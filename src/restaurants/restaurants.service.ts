import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Country } from '@prisma/client';

@Injectable()
export class RestaurantsService {
  constructor(private prisma: PrismaService) {}

  getAllRestaurants(userCountry?: Country) {
    return this.prisma.restaurant.findMany({
      where: userCountry
        ? { country: userCountry }
        : {},
    });
  }

  getRestaurantMenu(id: string, userCountry?: Country) {
    return this.prisma.menuItem.findMany({
      where: {
        restaurantId: id,
        ...(userCountry && {
          restaurant: {
            country: userCountry,
          },
        }),
      },
    });
  }
}