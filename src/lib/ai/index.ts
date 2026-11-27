import { AIProvider, AIResponse } from './providers/base';

class AIClient implements AIProvider {
  async generateText(prompt: string, systemPrompt?: string): Promise<AIResponse> {
    return this.request<AIResponse>({ prompt, systemPrompt, responseType: 'text' });
  }

  async generateJSON<T>(prompt: string, schema: unknown, systemPrompt?: string): Promise<T> {
    return this.request<T>({ prompt, schema, systemPrompt, responseType: 'json' });
  }

  private async request<T>(payload: Record<string, unknown>): Promise<T> {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'The AI service is unavailable.');
    return result as T;
  }
}

export const ai = new AIClient();
