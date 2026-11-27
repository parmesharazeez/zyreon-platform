export interface AIResponse {
  content: string;
  usage: {
    inputTokens: number;
    outputTokens: number;
  };
}

export interface AIProvider {
  generateText(prompt: string, systemPrompt?: string): Promise<AIResponse>;
  generateJSON<T>(prompt: string, schema: unknown, systemPrompt?: string): Promise<T>;
}
