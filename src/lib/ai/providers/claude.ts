import Anthropic from '@anthropic-ai/sdk';
import { AIProvider, AIResponse } from './base';

export class ClaudeProvider implements AIProvider {
  private client: Anthropic;
  private readonly model = 'claude-sonnet-4-6';

  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.CLAUDE_API_KEY || process.env.NEXT_PUBLIC_CLAUDE_API_KEY || '',
    });
  }

  async generateText(prompt: string, systemPrompt = 'You are the Zyreon AI Tutor, a premium, concise, and encouraging mentor for Gen-Z students learning AI.'): Promise<AIResponse> {
    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: prompt }],
    });

    return {
      content: response.content.find((block) => block.type === 'text')?.text ?? '',
      usage: {
        inputTokens: response.usage.input_tokens,
        outputTokens: response.usage.output_tokens,
      },
    };
  }

  async generateJSON<T>(prompt: string, schema: unknown, systemPrompt = 'You are a structured data generator for Zyreon. Always return valid JSON.'): Promise<T> {
    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: 4096,
      system: `${systemPrompt}\n\nReturn the response as a JSON object matching this schema: ${JSON.stringify(schema)}`,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = response.content.find((block) => block.type === 'text')?.text ?? '';
    return JSON.parse(text) as T;
  }
}
