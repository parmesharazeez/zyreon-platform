'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const CHALLENGES = [
  {
    id: 'prompt-hacker',
    title: 'Prompt Hacker',
    category: 'Optimization',
    description: 'Analyze a weak prompt and rewrite it to achieve 10x better results using advanced techniques.',
    xp: 1000,
    difficulty: 'Intermediate',
    time: '30 min',
    icon: '🎯'
  },
  {
    id: 'hallucination-hunter',
    title: 'Hallucination Hunter',
    category: 'Evaluation',
    description: 'Identify subtle inaccuracies in an AI output and provide the verified correction.',
    xp: 800,
    difficulty: 'Beginner',
    time: '20 min',
    icon: '🔍'
  },
  {
    id: 'agent-architect',
    title: 'Agent Architect',
    category: 'Design',
    description: 'Design a multi-agent workflow to solve a complex business problem. Map the tool-use and reasoning loop.',
    xp: 2000,
    difficulty: 'Advanced',
    time: '60 min',
    icon: '🤖'
  },
  {
    id: 'mini-ai-tool',
    title: 'AI Tool Builder',
    category: 'Development',
    description: 'Build a functional mini AI utility that solves a specific problem using a modern LLM API.',
    xp: 3000,
    difficulty: 'Advanced',
    time: '120 min',
    icon: '🛠️'
  },
];

export default function ChallengesPage() {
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
              AI <span className="text-zyreon-accent">Missions</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/50 max-w-2xl"
            >
              Step beyond theory. Complete hands-on challenges, get AI-powered feedback, and prove your skills.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CHALLENGES.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl glass border border-white/10 hover:border-zyreon-accent/50 transition-all duration-500 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{challenge.icon}</span>
                  <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white/60 border border-white/10">
                    {challenge.category}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-zyreon-accent font-mono text-sm">
                  <Zap size={14} />
                  <span>{challenge.xp} XP</span>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-zyreon-accent transition-colors">{challenge.title}</h3>
              <p className="text-white/50 leading-relaxed mb-8 flex-grow">{challenge.description}</p>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <Target size={16} />
                    <span>{challenge.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <Clock size={16} />
                    <span>{challenge.time}</span>
                  </div>
                </div>
                <Link
                  href={`/challenges/${challenge.id}`}
                  className="p-3 bg-white text-black rounded-full hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-110 active:scale-95"
                >
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Clock } from 'lucide-react';
