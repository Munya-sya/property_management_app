import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Lease, Prisma } from '@prisma/client';

@Injectable()
export class LeasesService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.LeaseCreateInput): Promise<Lease> {
    return this.prisma.lease.create({
      data,
    });
  }

  async findAll(): Promise<Lease[]> {
    return this.prisma.lease.findMany({
      include: { unit: true, tenant: true },
    });
  }

  async findOne(id: string): Promise<Lease | null> {
    return this.prisma.lease.findUnique({
      where: { id },
      include: { unit: true, tenant: true },
    });
  }

  async terminate(id: string): Promise<Lease> {
    return this.prisma.lease.update({
      where: { id },
      data: { status: 'TERMINATED' },
    });
  }
}
