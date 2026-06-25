import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('ai-extraction')
export class AiExtractionWorker extends WorkerHost {
  async process(job: Job<any, any, string>): Promise<any> {
    console.log(`Processing AI extraction job ${job.id}:`, job.data);
    // Simulate AI extraction logic
    return { status: 'extracted', data: { tenantName: 'Extracted User' } };
  }
}
