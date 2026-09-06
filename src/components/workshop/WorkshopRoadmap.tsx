'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, Lock } from 'lucide-react';
import Link from 'next/link';

interface Lesson {
  id: string;
  title: string;
  order: number;
  completed: boolean;
  locked: boolean;
}

interface WorkshopRoadmapProps {
  lessons: Lesson[];
  currentLessonId: string;
  onLessonSelect: (id: string) => void;
}

export default function WorkshopRoadmap({ lessons, currentLessonId, onLessonSelect }: WorkshopRoadmapProps) {
  return (
    <div className="flex flex-col h-full p-6 border-r border-white/10 bg-zyreon-dark/30">
      <div className="mb-8">
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Roadmap</h3>
        <div className="text-xl font-bold tracking-tighter">Curriculum</div>
      </div>

      <div className="flex flex-col gap-6 relative">
        <div className="absolute left-5 top-4 bottom-4 w-0.5 bg-white/10" />

        {lessons.sort((a, b) => a.order - b.order).map((lesson, index) => {
          const isActive = lesson.id === currentLessonId;

          return (
            <div
              key={lesson.id}
              className="relative pl-12 group cursor-pointer"
              onClick={() => !lesson.locked && onLessonSelect(lesson.id)}
            >
              <div className={`absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all duration-300 ${
                isActive ? 'bg-zyreon-accent text-black scale-110 shadow-lg shadow-zyreon-accent/20' :
                lesson.completed ? 'bg-green-500 text-white' : 'bg-zyreon-black border border-white/20 text-white/40'
              }`}>
                {lesson.completed ? <CheckCircle size={20} /> :
                 lesson.locked ? <Lock size={20} /> :
                 <Circle size={20} />}
              </div>

              <div className={`transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>
                <div className={`text-sm font-bold ${isActive ? 'text-zyreon-accent' : 'text-white'}`}>
                  {lesson.title}
                </div>
                <div className="text-[10px] text-white/40 uppercase tracking-wider">Lesson 0{index + 1}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
