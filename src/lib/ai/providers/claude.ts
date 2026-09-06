import Anthropic from '@anthropic-ai/sdk';
import { AIProvider, AIResponse } from './base';

export class ClaudeProvider implements AIProvider {
  private client: Anthropic;

  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.NEXT_PUBLIC_CLAUDE_API_KEY || '',
    });
  }

  async generateText(prompt: string, systemPrompt = 'You are the Zyreon AI Tutor, a premium, concise, and encouraging mentor for Gen-Z students learning AI.'): Promise<AIResponse> {
    const response = await this.client.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: prompt }],
    });

    return {
      content: response.content[0].text as string,
      usage: {
        inputTokens: response.usage.input_tokens,
        outputTokens: response.usage.output_tokens,
      },
    };
  }

  async generateJSON<T>(prompt: string, schema: any, systemPrompt = 'You are a structured data generator for Zyreon. Always return valid JSON.'): Promise<T> {
    const response = await this.client.messages.create({
      model: 'claude-3-5-sonnet-20240620',
      max_tokens: 4096,
      system: `${systemPrompt}\n\nReturn the response as a JSON object matching this schema: ${JSON.stringify(schema)}`,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = response.content[0].text as string;
    return JSON.parse(text) as T;
  }
}
