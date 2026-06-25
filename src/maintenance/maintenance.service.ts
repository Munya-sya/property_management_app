import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MaintenanceTicket, Prisma } from '@prisma/client';

@Injectable()
export class MaintenanceService {
  constructor(private prisma: PrismaService) {}

  async create(
    data: Prisma.MaintenanceTicketCreateInput,
  ): Promise<MaintenanceTicket> {
    return this.prisma.maintenanceTicket.create({
      data,
    });
  }

  async findAll(): Promise<MaintenanceTicket[]> {
    return this.prisma.maintenanceTicket.findMany({
      include: { unit: true },
    });
  }

  async updateStatus(id: string, status: string): Promise<MaintenanceTicket> {
    return this.prisma.maintenanceTicket.update({
      where: { id },
      data: { status },
    });
  }
}
