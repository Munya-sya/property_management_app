import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async getFinancialSummary() {
    const totalInvoiced = await this.prisma.invoice.aggregate({
      _sum: { amount: true },
    });
    const totalPaid = await this.prisma.payment.aggregate({
      _sum: { amount: true },
    });
    return {
      totalInvoiced: totalInvoiced._sum.amount || 0,
      totalPaid: totalPaid._sum.amount || 0,
      outstanding:
        (totalInvoiced._sum.amount || 0) - (totalPaid._sum.amount || 0),
    };
  }
}
