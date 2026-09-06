import { ai } from '../index';

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  questions: QuizQuestion[];
}

export class QuizService {
  async generateQuiz(topic: string, difficulty: string, count: number, objective: string): Promise<Quiz> {
    const prompt = `Generate a high-quality AI quiz about ${topic}.
    Difficulty: ${difficulty}
    Question Count: ${count}
    Learning Objective: ${objective}

    Ensure the questions test conceptual understanding, not just rote memorization.
    Provide clear, distinct options and a detailed explanation for the correct answer.`;

    const schema = {
      id: 'string',
      title: 'string',
      questions: [
        {
          id: 'string',
          text: 'string',
          options: ['string'],
          answer: 'number',
          explanation: 'string'
        }
      ]
    };

    return ai.generateJSON<Quiz>(prompt, schema, 'You are an expert AI educator. Create challenging yet fair quizzes that follow Bloom\'s Taxonomy.');
  }

  async evaluateAnswer(question: string, correctAnswer: string, studentAnswer: string): Promise<{ isCorrect: boolean, feedback: string }> {
    const prompt = `Question: ${question}\nCorrect Answer: ${correctAnswer}\nStudent Answer: ${studentAnswer}\n\nEvaluate if the student's answer is conceptually correct. It doesn't have to match the correct answer word-for-word, but it must demonstrate understanding.`;

    const schema = {
      isCorrect: 'boolean',
      feedback: 'string'
    };

    return ai.generateJSON(prompt, schema, 'You are a fair and encouraging AI grader. Provide specific feedback on why the answer is correct or incorrect.');
  }

  async generateExplanation(question: string, correctAnswer: string, studentAnswer: string): Promise<string> {
    const prompt = `Question: ${question}\nCorrect Answer: ${correctAnswer}\nStudent Answer: ${studentAnswer}\n\nExplain the concept behind this question clearly. Contrast the student's mistake with the correct reasoning.`;

    return (await ai.generateText(prompt, 'You are an AI Tutor. Provide deep, intuitive explanations that help students have "aha!" moments.')).content;
  }
}
