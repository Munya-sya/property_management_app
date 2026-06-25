import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Payment, Prisma } from '@prisma/client';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.PaymentCreateInput): Promise<Payment> {
    // When a payment is created, we should update the invoice status if needed
    const payment = await this.prisma.payment.create({
      data,
    });

    const invoice = await this.prisma.invoice.findUnique({
      where: { id: data.invoice.connect?.id },
      include: { payments: true },
    });

    if (invoice) {
      const totalPaid = invoice.payments.reduce((sum, p) => sum + p.amount, 0);
      if (totalPaid >= invoice.amount) {
        await this.prisma.invoice.update({
          where: { id: invoice.id },
          data: { status: 'PAID' },
        });
      } else if (totalPaid > 0) {
        await this.prisma.invoice.update({
          where: { id: invoice.id },
          data: { status: 'PARTIAL' },
        });
      }
    }

    return payment;
  }

  async findAll(): Promise<Payment[]> {
    return this.prisma.payment.findMany({
      include: { invoice: true },
    });
  }
}
