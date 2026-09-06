'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, Flame, BookOpen, Target, ShieldCheck, ExternalLink } from 'lucide-react';

const SKILLS = [
  { name: 'Prompt Engineering', level: 85, color: 'bg-blue-500' },
  { name: 'Generative AI', level: 60, color: 'bg-green-500' },
  { name: 'AI Agents', level: 40, color: 'bg-yellow-500' },
  { name: 'Computer Vision', level: 15, color: 'bg-purple-500' },
  { name: 'Neural Networks', level: 90, color: 'bg-red-500' },
];

const ACHIEVEMENTS = [
  { title: 'First Step', description: 'Completed your first lesson', icon: '🚀', rarity: 'Common' },
  { title: 'On Fire', description: 'Maintained a 7-day streak', icon: '🔥', rarity: 'Rare' },
  { title: 'Quiz Master', description: 'Score 90%+ on five quizzes', icon: '🎯', rarity: 'Rare' },
  { title: 'Architect', description: 'Designed a complex agent workflow', icon: '🏗️', rarity: 'Legendary' },
];

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-zyreon-black text-white px-6 py-24">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Header */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-[3rem] border border-white/10 text-center">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-zyreon-accent to-yellow-600 animate-spin-slow" />
                <div className="absolute inset-1 rounded-full bg-zyreon-black flex items-center justify-center overflow-hidden">
                  <img src="https://via.placeholder.com/128" alt="User" className="w-full h-full object-cover" />
                </div>
              </div>
              <h1 className="text-3xl font-bold tracking-tighter mb-2">Student Name</h1>
              <p className="text-white/40 text-sm mb-8">Aspiring AI Architect</p>
              <div className="flex justify-center gap-4">
                <div className="px-4 py-2 bg-white/5 rounded-full text-xs font-bold border border-white/10">LVL 08</div>
                <div className="px-4 py-2 bg-zyreon-accent/10 text-zyreon-accent rounded-full text-xs font-bold border border-zyreon-accent/20">1,840 XP</div>
              </div>
            </div>

            <div className="glass p-8 rounded-[3rem] border border-white/10">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
                <Flame size={20} className="text-orange-500" />
                Stats
              </h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm">Daily Streak</span>
                  <span className="font-bold">12 Days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm">Workshops Done</span>
                  <span className="font-bold">6 / 12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-sm">Quizzes Passed</span>
                  <span className="font-bold">18</span>
                </div>
              </div>
            </div>
          </div>

          {/* Skills and Achievements */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold tracking-tighter flex items-center gap-3">
                  <Target size={28} className="text-zyreon-accent" />
                  Skill Map
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {SKILLS.map(skill => (
                  <div key={skill.name} className="glass p-6 rounded-3xl border border-white/10">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-medium text-white/80">{skill.name}</span>
                      <span className="text-xs font-mono text-white/40">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className={`h-full ${skill.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold tracking-tighter flex items-center gap-3">
                  <Award size={28} className="text-zyreon-accent" />
                  Hall of Fame
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {ACHIEVEMENTS.map(ach => (
                  <motion.div
                    key={ach.title}
                    whileHover={{ y: -5 }}
                    className="glass p-6 rounded-3xl border border-white/10 text-center group hover:border-zyreon-accent/50 transition-all"
                  >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{ach.icon}</div>
                    <h4 className="text-sm font-bold mb-1">{ach.title}</h4>
                    <p className="text-[10px] text-white/40 uppercase font-bold">{ach.rarity}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
