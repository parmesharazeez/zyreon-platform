'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, BarChart, Users, Zap } from 'lucide-react';
import Link from 'next/link';

interface WorkshopCardProps {
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  skills: string[];
  slug: string;
}

export default function WorkshopCard({ title, description, duration, difficulty, xp, skills, slug }: WorkshopCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative p-8 rounded-3xl glass border border-white/10 hover:border-zyreon-accent/50 transition-all duration-500 flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          difficulty === 'Beginner' ? 'bg-green-500/10 text-green-400' :
          difficulty === 'Intermediate' ? 'bg-yellow-500/10 text-yellow-400' :
          'bg-red-500/10 text-red-400'
        }`}>
          {difficulty}
        </span>
        <div className="flex items-center gap-1 text-zyreon-accent font-mono text-sm">
          <Zap size={14} />
          <span>{xp} XP</span>
        </div>
      </div>

      <h3 className="text-2xl font-bold mb-4 group-hover:text-zyreon-accent transition-colors">{title}</h3>
      <p className="text-white/50 leading-relaxed mb-8 flex-grow">{description}</p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <Clock size={16} />
          <span>{duration}</span>
        </div>
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <Users size={16} />
          <span>1.2k students</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {skills.map(skill => (
          <span key={skill} className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-white/60 border border-white/10">
            {skill}
          </span>
        ))}
      </div>

      <Link
        href={`/workshops/${slug}`}
        className="w-full py-4 bg-white text-black rounded-2xl font-bold text-center hover:bg-zyreon-accent transition-all duration-300 transform active:scale-95"
      >
        Start Learning
      </Link>
    </motion.div>
  );
}
