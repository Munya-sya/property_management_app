import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { NotificationsWorker } from './notifications.worker';
import { AiExtractionWorker } from './ai-extraction.worker';
import { QueuesService } from './queues.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'notifications',
    }),
    BullModule.registerQueue({
      name: 'ai-extraction',
    }),
  ],
  providers: [NotificationsWorker, AiExtractionWorker, QueuesService],
  exports: [BullModule, QueuesService],
})
export class QueuesModule {}
