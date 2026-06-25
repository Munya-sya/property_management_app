import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { BullModule } from '@nestjs/bullmq';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';
import { PropertiesModule } from './properties/properties.module';
import { TenantsModule } from './tenants/tenants.module';
import { LeasesModule } from './leases/leases.module';
import { InvoicesModule } from './invoices/invoices.module';
import { PaymentsModule } from './payments/payments.module';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { NotificationsModule } from './notifications/notifications.module';
import { AiExtractionModule } from './ai-extraction/ai-extraction.module';
import { AiConfirmationModule } from './ai-confirmation/ai-confirmation.module';
import { ChatbotModule } from './chatbot/chatbot.module';
import { ReportsModule } from './reports/reports.module';
import { SettingsModule } from './settings/settings.module';
import { QueuesModule } from './queues/queues.module';
import { SecretsModule } from './secrets/secrets.module';
import { SecretsService } from './secrets/secrets.service';

@Module({
  imports: [
    BullModule.forRootAsync({
      imports: [SecretsModule],
      useFactory: async (secretsService: SecretsService) => ({
        connection: await secretsService.getRedisConfig(),
      }),
      inject: [SecretsService],
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 10,
      },
    ]),
    PrismaModule,
    AuthModule,
    PropertiesModule,
    TenantsModule,
    LeasesModule,
    InvoicesModule,
    PaymentsModule,
    MaintenanceModule,
    NotificationsModule,
    AiExtractionModule,
    AiConfirmationModule,
    ChatbotModule,
    ReportsModule,
    SettingsModule,
    QueuesModule,
    SecretsModule,
  ],
  controllers: [AppController, UsersController],
  providers: [
    AppService,
    UsersService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule { }
