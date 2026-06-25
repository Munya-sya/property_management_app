import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Property, Unit, Prisma } from '@prisma/client';

@Injectable()
export class PropertiesService {
  constructor(private prisma: PrismaService) {}

  async createProperty(data: Prisma.PropertyCreateInput): Promise<Property> {
    return this.prisma.property.create({
      data,
    });
  }

  async findAllProperties(): Promise<Property[]> {
    return this.prisma.property.findMany({
      include: { units: true },
    });
  }

  async findOneProperty(id: string): Promise<Property | null> {
    return this.prisma.property.findUnique({
      where: { id },
      include: { units: true },
    });
  }

  async createUnit(data: Prisma.UnitCreateManyInput): Promise<Unit> {
    return this.prisma.unit.create({
      data,
    });
  }

  async findUnitsByProperty(propertyId: string): Promise<Unit[]> {
    return this.prisma.unit.findMany({
      where: { propertyId },
    });
  }
}
