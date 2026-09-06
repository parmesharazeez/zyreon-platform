'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Heart, Share2, Plus, Search, Filter, Award } from 'lucide-react';

const MOCK_POSTS = [
  {
    id: '1',
    user: 'Alex Rivera',
    role: 'AI Architect',
    avatar: 'https://via.placeholder.com/48',
    content: 'Just built a multi-agent workflow that automates 80% of my market research. The secret is in the recursive feedback loop between the Researcher and the Critic agent!',
    tags: ['#AIagents', '#Workflow'],
    likes: 124,
    comments: 18,
    type: 'Project'
  },
  {
    id: '2',
    user: 'Sarah Chen',
    role: 'Prompt Engineer',
    avatar: 'https://via.placeholder.com/48',
    content: 'Has anyone tried the new Claude 3.5 Sonnet for complex coding tasks? The reasoning capabilities are insane. Check out this prompt for generating full-stack apps.',
    tags: ['#Claude3', '#Prompting'],
    likes: 89,
    comments: 12,
    type: 'Discussion'
  },
  {
    id: '3',
    user: 'Marcus Thorne',
    role: 'Student',
    avatar: 'https://via.placeholder.com/48',
    content: 'Just unlocked the "First Step" achievement! The AI Foundations workshop was a game changer. Moving on to Prompt Engineering now.',
    tags: ['#Milestone', '#Learning'],
    likes: 45,
    comments: 5,
    type: 'Achievement'
  }
];

export default function CommunityPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <div className="min-h-screen bg-zyreon-black text-white px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
              The <span className="text-zyreon-accent">Nexus</span>
            </h1>
            <p className="text-xl text-white/50 max-w-2xl">
              Where the generation building what's next shares discoveries, projects, and prompts.
            </p>
          </div>
          <button className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zyreon-accent transition-all flex items-center gap-2 transform hover:scale-105 active:scale-95">
            <Plus size={20} />
            Share Discovery
          </button>
        </header>

        <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-4">
          {['All', 'Projects', 'Discussions', 'Achievements'].map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all border ${
                activeFilter === filter ? 'bg-white text-black border-white' : 'glass border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {MOCK_POSTS.filter(p => activeFilter === 'All' || p.type === filterMap[filter]).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass p-8 rounded-[2.5rem] border border-white/10 hover:border-zyreon-accent/30 transition-all group"
              >
                <div className="flex items-start gap-6">
                  <img src={post.avatar} alt={post.user} className="w-12 h-12 rounded-full border-2 border-white/10" />
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-bold text-lg">{post.user}</h4>
                        <p className="text-xs text-white/40">{post.role}</p>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zyreon-accent bg-zyreon-accent/10 px-3 py-1 rounded-full">
                        {post.type}
                      </div>
                    </div>
                    <p className="text-white/70 leading-relaxed mb-6 text-lg">
                      {post.content}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {post.tags.map(tag => (
                        <span key={tag} className="text-xs text-white/40 hover:text-zyreon-accent transition-colors cursor-pointer">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-2 text-white/40 hover:text-red-400 transition-colors text-sm">
                        <Heart size={18} />
                        <span>{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-white/40 hover:text-blue-400 transition-colors text-sm">
                        <MessageSquare size={18} />
                        <span>{post.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm ml-auto">
                        <Share2 size={18} />
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const filterMap: Record<string, string> = {
  'Projects': 'Project',
  'Discussions': 'Discussion',
  'Achievements': 'Achievement'
};
