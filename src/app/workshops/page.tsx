'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, BookOpen } from 'lucide-react';
import WorkshopCard from '@/components/landing/WorkshopCard';

const ALL_WORKSHOPS = [
  {
    title: 'AI Foundations',
    description: 'Understand the fundamental principles of Neural Networks, LLMs, and the current state of artificial intelligence.',
    duration: '4 hours',
    difficulty: 'Beginner' as const,
    xp: 500,
    skills: ['LLMs', 'Neural Networks', 'AI Ethics'],
    slug: 'ai-foundations'
  },
  {
    title: 'Prompt Engineering',
    description: 'Learn the art of communicating with AI to elicit high-quality, precise, and creative outputs.',
    duration: '6 hours',
    difficulty: 'Beginner' as const,
    xp: 800,
    skills: ['Chain-of-Thought', 'Few-Shot', 'System Prompts'],
    slug: 'prompt-engineering'
  },
  {
    title: 'Build Your First AI App',
    description: 'Go from zero to production. Build a real-world application integrated with modern AI APIs.',
    duration: '12 hours',
    difficulty: 'Intermediate' as const,
    xp: 1500,
    skills: ['Next.js', 'API Integration', 'Vector DBs'],
    slug: 'first-ai-app'
  },
  {
    title: 'AI Agents',
    description: 'Design and deploy autonomous agents capable of reasoning, planning, and executing complex workflows.',
    duration: '15 hours',
    difficulty: 'Advanced' as const,
    xp: 2500,
    skills: ['Agentic Workflows', 'Tool-Use', 'AutoGPT'],
    slug: 'ai-agents'
  },
  {
    title: 'Generative AI',
    description: 'Explore the frontier of image, video, and audio generation. Learn the architecture behind Diffusion models.',
    duration: '10 hours',
    difficulty: 'Intermediate' as const,
    xp: 1200,
    skills: ['Stable Diffusion', 'Midjourney', 'GANs'],
    slug: 'generative-ai'
  },
  {
    title: 'Computer Vision',
    description: 'Teach machines to see. Understand object detection, segmentation, and image recognition.',
    duration: '14 hours',
    difficulty: 'Advanced' as const,
    xp: 2000,
    skills: ['PyTorch', 'CNNs', 'YOLO'],
    slug: 'computer-vision'
  },
];

export default function WorkshopsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('All');

  const filteredWorkshops = ALL_WORKSHOPS.filter(w => {
    const matchesSearch = w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         w.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = filterDifficulty === 'All' || w.difficulty === filterDifficulty;
    return matchesSearch && matchesDifficulty;
  });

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
              Our <span className="text-zyreon-accent">Workshops</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/50 max-w-2xl"
            >
              Structured learning paths designed to transform you into an AI Architect.
            </motion.p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
            <input
              type="text"
              placeholder="Search workshops..."
              className="w-full pl-12 pr-4 py-4 glass rounded-2xl border border-white/10 outline-none focus:border-zyreon-accent/50 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <button className="px-6 py-4 glass rounded-2xl border border-white/10 flex items-center gap-2 hover:bg-white/10 transition-all">
                <Filter size={20} className="text-white/60" />
                <span className="text-sm font-medium">{filterDifficulty}</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-48 glass rounded-2xl border border-white/10 p-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all z-50">
                {['All', 'Beginner', 'Intermediate', 'Advanced'].map(diff => (
                  <button
                    key={diff}
                    onClick={() => setFilterDifficulty(diff)}
                    className="w-full text-left px-4 py-2 rounded-xl text-sm hover:bg-white/10 transition-colors"
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorkshops.map((workshop) => (
              <motion.div
                key={workshop.slug}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <WorkshopCard {...workshop} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredWorkshops.length === 0 && (
          <div className="text-center py-32">
            <div className="inline-flex p-6 bg-white/5 rounded-full mb-6">
              <Search size={48} className="text-white/20" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No workshops found</h3>
            <p className="text-white/50">Try adjusting your search or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
