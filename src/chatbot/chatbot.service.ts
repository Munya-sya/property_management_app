import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatbotService {
  async handleMessage(message: string): Promise<string> {
    // This would normally call an AI service
    return `You said: ${message}. How can I help you today?`;
  }
}
