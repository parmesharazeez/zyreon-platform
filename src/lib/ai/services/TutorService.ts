import { ai } from '../index';

export interface TutorContext {
  lessonContent: string;
  userProgress: Record<string, unknown>;
  chatHistory: { role: 'user' | 'assistant', content: string }[];
  userName: string;
}

export class TutorService {
  async tutor(prompt: string, context: TutorContext): Promise<string> {
    const fullPrompt = `
      User Question: ${prompt}

      Current Lesson Context:
      ${context.lessonContent}

      User Profile:
      - Name: ${context.userName}
      - Progress: ${JSON.stringify(context.userProgress)}

      Recent Conversation:
      ${context.chatHistory.map(m => `${m.role}: ${m.content}`).join('\\n')}
    `;

    const response = await ai.generateText(
      fullPrompt,
      'You are the Zyreon AI Tutor. Your goal is to guide the student toward mastery without simply giving them the answer. Be encouraging, use analogies, and relate everything back to the current lesson.'
    );

    return response.content;
  }
}
