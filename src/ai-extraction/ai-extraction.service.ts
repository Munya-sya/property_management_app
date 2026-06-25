import { Injectable } from '@nestjs/common';

@Injectable()
export class AiExtractionService {
  async extractInformation(fileUrl: string): Promise<any> {
    // This would normally call an AI service like Gemini or OpenAI
    // For now, we simulate extraction
    return {
      tenantName: 'John Doe',
      rentAmount: 1200,
      leaseStartDate: new Date(),
    };
  }
}
