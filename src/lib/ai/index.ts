import { ClaudeProvider } from './providers/claude';
import { AIProvider, AIResponse } from './providers/base';

class AIClient {
  private provider: AIProvider;

  constructor() {
    // Default to Claude. Can be extended to switch providers based on config.
    this.provider = new ClaudeProvider();
  }

  async generateText(prompt: string, systemPrompt?: string): Promise<AIResponse> {
    return this.provider.generateText(prompt, systemPrompt);
  }

  async generateJSON<T>(prompt: string, schema: any, systemPrompt?: string): Promise<T> {
    return this.provider.generateJSON<T>(prompt, schema, systemPrompt);
  }
}

export const ai = new AIClient();
