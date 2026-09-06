'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Flame, BookOpen, Target, Award, ArrowRight, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-zyreon-black text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 text-zyreon-accent mb-4"
            >
              <LayoutDashboard size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">Command Center</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold tracking-tighter"
            >
              Welcome back, <span className="text-zyreon-accent">Architect.</span>
            </motion.h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Current Level</span>
              <span className="text-3xl font-black text-white">LVL 08</span>
            </div>
            <div className="w-16 h-16 rounded-full bg-zyreon-accent text-black flex items-center justify-center font-black text-2xl shadow-lg shadow-zyreon-accent/20">
              08
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {/* Stats Cards */}
          <StatCard icon={Zap} label="Total XP" value="12,840" color="text-yellow-400" />
          <StatCard icon={Flame} label="Day Streak" value="14" color="text-orange-500" />
          <StatCard icon={Trophy} label="Achievements" value="24" color="text-blue-400" />
          <StatCard icon={BookOpen} label="Workshops" value="6/12" color="text-green-400" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Mission - Large Bento Card */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full glass p-8 rounded-[3rem] border border-white/10 relative overflow-hidden group"
            >
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <span className="px-4 py-1 bg-zyreon-accent text-black rounded-full text-xs font-bold uppercase tracking-widest">
                    Current Mission
                  </span>
                  <span className="text-white/40 text-sm font-mono">Progress: 72%</span>
                </div>

                <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6">
                  AI Agents — <br />
                  <span className="text-zyreon-accent">Mission 04: Tool-Use</span>
                </h2>
                <p className="text-white/50 text-lg max-w-xl mb-12 leading-relaxed">
                  You are currently mastering the integration of external tools into agentic reasoning loops. Complete the current checkpoint to earn 500 XP.
                </p>

                <div className="mt-auto flex items-center justify-between">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-zyreon-black bg-white/10" />
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-zyreon-black bg-zyreon-accent text-black flex items-center justify-center text-xs font-bold">
                      +12
                    </div>
                  </div>
                  <Link
                    href="/workshops/ai-agents"
                    className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-2"
                  >
                    Continue Learning <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-zyreon-accent/10 blur-[100px] rounded-full group-hover:bg-zyreon-accent/20 transition-all duration-700" />
            </motion.div>
          </div>

          {/* Skill Map - Small Bento Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full glass p-8 rounded-[3rem] border border-white/10 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-8">
                <Target size={20} className="text-zyreon-accent" />
                <h3 className="text-xl font-bold">Skill Map</h3>
              </div>

              <div className="space-y-6 flex-grow">
                <SkillRow label="Prompt Engineering" percent={85} color="bg-blue-500" />
                <SkillRow label="Generative AI" percent={60} color="bg-green-500" />
                <SkillRow label="AI Agents" percent={40} color="bg-yellow-500" />
                <SkillRow label="Computer Vision" percent={15} color="bg-purple-500" />
                <SkillRow label="Neural Networks" percent={90} color="bg-red-500" />
              </div>

              <button className="w-full py-4 glass rounded-2xl text-sm font-bold hover:bg-white/10 transition-all mt-8">
                View Full Map
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any, label: string, value: string, color: string }) {
  return (
    <div className="glass p-6 rounded-3xl border border-white/10 flex items-center gap-6 group hover:border-white/20 transition-all">
      <div className={`p-4 rounded-2xl bg-white/5 ${color} group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
      <div>
        <div className="text-xs font-bold text-white/40 uppercase tracking-widest">{label}</div>
        <div className="text-2xl font-black">{value}</div>
      </div>
    </div>
  );
}

function SkillRow({ label, percent, color }: { label: string, percent: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-medium">
        <span className="text-white/60">{label}</span>
        <span className="text-white/40">{percent}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}
