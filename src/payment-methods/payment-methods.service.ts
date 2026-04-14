import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentMethodDto } from './dto/create-payment-method.dto';
import { UpdatePaymentMethodDto } from './dto/update-payment-method.dto';

@Injectable()
export class PaymentMethodsService {
  constructor(private prisma: PrismaService) {}

  create(userId: string, dto: CreatePaymentMethodDto) {
    return this.prisma.paymentMethod.create({
      data: {
        type: dto.type,
        details: dto.details,
        userId,
      },
    });
  }

  findAll(userId: string) {
    return this.prisma.paymentMethod.findMany({
      where: { userId },
    });
  }

  update(id: string, dto: UpdatePaymentMethodDto) {
    return this.prisma.paymentMethod.update({
      where: { id },
      data: {
        ...(dto.type && { type: dto.type }),
        ...(dto.details && { details: dto.details }),
      },
    });
  }

  remove(id: string) {
    return this.prisma.paymentMethod.delete({
      where: { id },
    });
  }
}