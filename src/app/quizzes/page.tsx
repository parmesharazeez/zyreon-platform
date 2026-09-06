'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const QUIZ_CATEGORIES = [
  {
    id: 'ai-fundamentals',
    title: 'AI Fundamentals',
    description: 'Test your grasp of the basic building blocks of AI.',
    questions: 10,
    xp: 200,
    duration: '10 min',
    icon: '🧠',
    color: 'text-blue-400'
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    description: 'Do you know how to steer the AI to perfection?',
    questions: 15,
    xp: 300,
    duration: '15 min',
    icon: '✍️',
    color: 'text-green-400'
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    description: 'Explore the mechanics of Diffusion and Transformer models.',
    questions: 12,
    xp: 250,
    duration: '12 min',
    icon: '🎨',
    color: 'text-yellow-400'
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description: 'Test your knowledge on autonomous reasoning and tool use.',
    questions: 10,
    xp: 400,
    duration: '15 min',
    icon: '🤖',
    color: 'text-purple-400'
  },
];

export default function QuizzesPage() {
  return (
    <div className="min-h-screen bg-zyreon-black text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
            >
              Prove Your <span className="text-zyreon-accent">Mastery</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/50 max-w-2xl"
            >
              Challenge yourself with AI-powered quizzes. Earn XP, unlock achievements, and climb the leaderboard.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {QUIZ_CATEGORIES.map((quiz, index) => (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl glass border border-white/10 hover:border-zyreon-accent/50 transition-all duration-500 flex items-center justify-between"
            >
              <div className="flex items-center gap-8">
                <div className="text-5xl">{quiz.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">{quiz.title}</h3>
                  <p className="text-white/50 text-sm mb-4 leading-relaxed">{quiz.description}</p>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-white/40 text-xs">
                      <Trophy size={14} className="text-zyreon-accent" />
                      <span>{quiz.xp} XP</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/40 text-xs">
                      <Clock size={14} className="text-zyreon-accent" />
                      <span>{quiz.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/40 text-xs">
                      <Zap size={14} className="text-zyreon-accent" />
                      <span>{quiz.questions} Questions</span>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href={`/quizzes/${quiz.id}`}
                className="p-4 bg-white text-black rounded-full hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-110 active:scale-95"
              >
                <ArrowRight size={24} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
