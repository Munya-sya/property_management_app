import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Invoice, Prisma } from '@prisma/client';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.InvoiceCreateInput): Promise<Invoice> {
    return this.prisma.invoice.create({
      data,
    });
  }

  async findAll(): Promise<Invoice[]> {
    return this.prisma.invoice.findMany({
      include: { lease: true, payments: true },
    });
  }

  async findByLease(leaseId: string): Promise<Invoice[]> {
    return this.prisma.invoice.findMany({
      where: { leaseId },
    });
  }

  async updateStatus(id: string, status: string): Promise<Invoice> {
    return this.prisma.invoice.update({
      where: { id },
      data: { status },
    });
  }
}
