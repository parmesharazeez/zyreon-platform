'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import WorkshopRoadmap from '@/components/workshop/WorkshopRoadmap';
import LessonContent from '@/components/workshop/LessonContent';
import AITutor from '@/components/workshop/AITutor';

const MOCK_WORKSHOPS: Record<string, any> = {
  'ai-foundations': {
    title: 'AI Foundations',
    description: 'Understand the fundamental principles of Neural Networks, LLMs, and the current state of artificial intelligence.',
    lessons: [
      {
        id: 'l1',
        title: 'What is AI?',
        content: 'Artificial Intelligence is the simulation of human intelligence by machines. Modern AI is driven by Machine Learning (ML), specifically Deep Learning. \\n\\nDeep Learning uses neural networks with many layers to recognize patterns in data. This is how your phone recognizes your face or how a car drives itself.',
        order: 1,
        completed: true,
        locked: false,
        mission: {
          question: 'In your own words, explain the difference between AI and Machine Learning.',
          criteria: 'Must mention that ML is a subset of AI and focuses on learning from data without being explicitly programmed.'
        }
      },
      {
        id: 'l2',
        title: 'Neural Networks 101',
        content: 'A neural network is inspired by the human brain. It consists of an input layer, several hidden layers, and an output layer. \\n\\nEach connection has a weight that is adjusted during training. When a network learns, it is essentially finding the optimal weights to minimize a loss function.',
        order: 2,
        completed: false,
        locked: false,
        mission: {
          question: 'What is the purpose of a loss function in a neural network?',
          criteria: 'Must explain that it measures the error between the predicted output and the actual target.'
        }
      },
      {
        id: 'l3',
        title: 'The Rise of Transformers',
        content: 'Transformers are the architecture that made LLMs like GPT and Claude possible. Unlike previous models, they use a mechanism called Attention to process all parts of a sequence simultaneously.',
        order: 3,
        completed: false,
        locked: true,
        mission: {
          question: 'Why was the Attention mechanism a breakthrough for AI?',
          criteria: 'Must mention parallel processing and the ability to capture long-range dependencies in data.'
        }
      }
    ]
  },
  'prompt-engineering': {
    title: 'Prompt Engineering',
    description: 'Learn the art of communicating with AI to elicit high-quality, precise, and creative outputs.',
    lessons: [
      {
        id: 'p1',
        title: 'The Anatomy of a Prompt',
        content: 'A great prompt consists of: Persona, Context, Task, and Constraints. \\n\\nExample: "You are a Senior UX Designer (Persona). I am building a landing page for a Gen-Z AI platform (Context). Write 3 headlines (Task). Keep them under 6 words and avoid corporate jargon (Constraints)."',
        order: 1,
        completed: true,
        locked: false,
        mission: {
          question: 'Write a prompt for a travel agent AI using the Persona, Context, Task, and Constraints framework.',
          criteria: 'Must include all four elements clearly.'
        }
      }
    ]
  }
};

export default function WorkshopPage() {
  const params = useParams();
  const slug = params.slug as string;
  const workshop = MOCK_WORKSHOPS[slug] || MOCK_WORKSHOPS['ai-foundations'];
  const [currentLessonId, setCurrentLessonId] = useState(workshop.lessons[0].id);

  const currentLesson = workshop.lessons.find(l => l.id === currentLessonId) || workshop.lessons[0];

  return (
    <div className="flex h-[calc(100vh-72px)] overflow-hidden bg-zyreon-black text-white">
      <WorkshopRoadmap
        lessons={workshop.lessons}
        currentLessonId={currentLessonId}
        onLessonSelect={setCurrentLessonId}
      />

      <div className="flex-grow flex flex-col overflow-hidden">
        <LessonContent
          title={currentLesson.title}
          content={currentLesson.content}
          mission={currentLesson.mission}
        />
      </div>

      <AITutor
        lessonContext={`Workshop: ${workshop.title}\nLesson: ${currentLesson.title}\nContent: ${currentLesson.content}`}
        userName="Student"
      />
    </div>
  );
}
