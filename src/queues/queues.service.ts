import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class QueuesService {
  constructor(
    @InjectQueue('notifications') private notificationsQueue: Queue,
    @InjectQueue('ai-extraction') private aiExtractionQueue: Queue,
  ) {}

  async addNotificationJob(data: any) {
    return this.notificationsQueue.add('send-notification', data);
  }

  async addAiExtractionJob(data: any) {
    return this.aiExtractionQueue.add('extract-data', data);
  }
}
