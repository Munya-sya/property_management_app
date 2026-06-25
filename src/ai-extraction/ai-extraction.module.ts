import { Module } from '@nestjs/common';
import { AiExtractionService } from './ai-extraction.service';

@Module({
  providers: [AiExtractionService],
})
export class AiExtractionModule {}
