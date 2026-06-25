import { Module } from '@nestjs/common';
import { AiConfirmationService } from './ai-confirmation.service';

@Module({
  providers: [AiConfirmationService],
})
export class AiConfirmationModule {}
