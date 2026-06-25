import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { SecretsService } from '../secrets/secrets.service';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor(private secretsService: SecretsService) {
    super();
  }
  async onModuleInit() {
    const url = await this.secretsService.getDatabaseUrl();
    (this as any)._baseOptions = { datasources: { db: { url } } };
    await this.$connect();
  }
}
