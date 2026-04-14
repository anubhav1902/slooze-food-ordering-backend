import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async addToCart(
    userId: string,
    menuItemId: string,
    quantity: number,
  ) {
    const user = await this.prisma.user.findUnique({
  where: { id: userId },
});

if (!user) {
  throw new BadRequestException('User not found');
}

    const menuItem = await this.prisma.menuItem.findUnique({
      where: { id: menuItemId },
      include: {
        restaurant: true,
      },
    });

    if (!menuItem) {
      throw new BadRequestException('Menu item not found');
    }

    if (menuItem.restaurant.country !== user.country) {
      throw new BadRequestException(
        'You cannot order from another country',
      );
    }

    let cart = await this.prisma.cart.findFirst({
      where: { userId },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId },
      });
    }

    const existingItem = await this.prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        menuItemId,
      },
    });

    if (existingItem) {
      return this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + quantity,
        },
      });
    }

    return this.prisma.cartItem.create({
      data: {
        cartId: cart.id,
        menuItemId,
        quantity,
      },
    });
  }

  getCart(userId: string) {
    return this.prisma.cart.findFirst({
      where: { userId },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });
  }

  removeItem(itemId: string) {
    return this.prisma.cartItem.delete({
      where: { id: itemId },
    });
  }
}