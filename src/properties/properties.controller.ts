import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { Prisma } from '@prisma/client';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  create(@Body() data: Prisma.PropertyCreateInput) {
    return this.propertiesService.createProperty(data);
  }

  @Get()
  findAll() {
    return this.propertiesService.findAllProperties();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.propertiesService.findOneProperty(id);
  }

  @Post(':id/units')
  createUnit(
    @Param('id') id: string,
    @Body() data: Prisma.UnitCreateWithoutPropertyInput,
  ) {
    return this.propertiesService.createUnit({
      ...data,
      propertyId: id,
    });
  }

  @Get(':id/units')
  findUnits(@Param('id') id: string) {
    return this.propertiesService.findUnitsByProperty(id);
  }
}
