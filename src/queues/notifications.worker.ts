import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('notifications')
export class NotificationsWorker extends WorkerHost {
  async process(job: Job<any, any, string>): Promise<any> {
    console.log(`Processing notification job ${job.id}:`, job.data);
    // Simulate sending notification (e.g., Email or WhatsApp)
    return { status: 'sent' };
  }
}
