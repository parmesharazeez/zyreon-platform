'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, BookOpen, Users, BarChart3, Settings, Trash2, Edit3 } from 'lucide-react';

const MOCK_INSTRUCTOR_WORKSHOPS = [
  { id: 'w1', title: 'AI Foundations', students: 1240, completion: '78%', status: 'Published' },
  { id: 'w2', title: 'Prompt Engineering', students: 850, completion: '62%', status: 'Draft' },
  { id: 'w3', title: 'AI Agents', students: 0, completion: '0%', status: 'Draft' },
];

export default function InstructorDashboard() {
  return (
    <div className="min-h-screen bg-zyreon-black text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 text-zyreon-accent mb-4">
              <BookOpen size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">Instructor Hub</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">Course <span className="text-zyreon-accent">Studio</span></h1>
          </div>
          <button className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zyreon-accent transition-all flex items-center gap-2 transform hover:scale-105 active:scale-95">
            <Plus size={20} />
            Create New Workshop
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Analytics Overview */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="glass p-8 rounded-3xl border border-white/10">
              <div className="text-white/40 text-sm font-medium mb-2">Total Students</div>
              <div className="text-4xl font-black">2,090</div>
              <div className="text-green-400 text-xs mt-2 font-bold">+12% this month</div>
            </div>
            <div className="glass p-8 rounded-3xl border border-white/10">
              <div className="text-white/40 text-sm font-medium mb-2">Avg. Completion</div>
              <div className="text-4xl font-black">68%</div>
              <div className="text-white/40 text-xs mt-2 font-bold">Across 3 workshops</div>
            </div>
            <div className="glass p-8 rounded-3xl border border-white/10">
              <div className="text-white/40 text-sm font-medium mb-2">Total XP Awarded</div>
              <div className="text-4xl font-black">1.2M</div>
              <div className="text-zyreon-accent text-xs mt-2 font-bold">High engagement</div>
            </div>
          </div>

          {/* Workshop Management Table */}
          <div className="lg:col-span-3">
            <div className="glass rounded-[3rem] border border-white/10 overflow-hidden">
              <div className="p-8 border-b border-white/10 flex items-center justify-between">
                <h3 className="text-2xl font-bold">Your Workshops</h3>
                <div className="flex items-center gap-2 text-xs font-mono text-white/40">
                  <BarChart3 size={16} />
                  <span>Real-time analytics enabled</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-white/40 text-xs uppercase tracking-widest border-b border-white/10">
                      <th className="px-8 py-6">Workshop</th>
                      <th className="px-8 py-6">Students</th>
                      <th className="px-8 py-6">Completion</th>
                      <th className="px-8 py-6">Status</th>
                      <th className="px-8 py-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {MOCK_INSTRUCTOR_WORKSHOPS.map((workshop) => (
                      <tr key={workshop.id} className="group hover:bg-white/5 transition-colors">
                        <td className="px-8 py-6 font-bold">{workshop.title}</td>
                        <td className="px-8 py-6 text-white/60">{workshop.students}</td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="h-1.5 w-24 bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full bg-zyreon-accent" style={{ width: workshop.completion }} />
                            </div>
                            <span className="text-xs font-mono">{workshop.completion}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                            workshop.status === 'Published' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {workshop.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button className="p-2 text-white/40 hover:text-white transition-colors">
                              <Edit3 size={18} />
                            </button>
                            <button className="p-2 text-white/40 hover:text-red-400 transition-colors">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
