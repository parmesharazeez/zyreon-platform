import { NextResponse } from 'next/server';
import { ClaudeProvider } from '@/lib/ai/providers/claude';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.prompt !== 'string' || !body.prompt.trim()) {
    return NextResponse.json({ error: 'Add a prompt before running the AI tool.' }, { status: 400 });
  }

  if (!process.env.CLAUDE_API_KEY && !process.env.NEXT_PUBLIC_CLAUDE_API_KEY) {
    return NextResponse.json({ error: 'Add a Claude API key in the project environment to enable AI tools.' }, { status: 503 });
  }

  try {
    const provider = new ClaudeProvider();
    if (body.responseType === 'json') {
      const result = await provider.generateJSON(body.prompt, body.schema ?? {}, body.systemPrompt);
      return NextResponse.json(result);
    }
    return NextResponse.json(await provider.generateText(body.prompt, body.systemPrompt));
  } catch (error) {
    console.error('AI request failed:', error);
    return NextResponse.json({ error: 'The AI request could not be completed. Check the API key and try again.' }, { status: 502 });
  }
}
