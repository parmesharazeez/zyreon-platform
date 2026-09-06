'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command } from 'cmdk';
import { Search, ArrowRight, Sparkles, BookOpen, Trophy, FlaskConical, Users, User } from 'lucide-react';
import Link from 'next/link';

const COMMAND_ITEMS = [
  {
    group: 'Explore',
    items: [
      { label: 'Workshops', href: '/workshops', icon: BookOpen, description: 'Master AI through guided paths' },
      { label: 'Quizzes', href: '/quizzes', icon: Trophy, description: 'Test your knowledge and earn XP' },
      { label: 'Challenges', href: '/challenges', icon: Sparkles, description: 'Hands-on AI missions' },
      { label: 'AI Lab', href: '/lab', icon: FlaskConical, description: 'Experiment with AI tools' },
      { label: 'Community', href: '/community', icon: Users, description: 'Connect with other builders' },
    ]
  },
  {
    group: 'Account',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: User, description: 'Your learning command center' },
      { label: 'Profile', href: '/profile', icon: User, description: 'Your skills and achievements' },
    ]
  }
];

export default function CommandMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toggleMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleMenu]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-32 px-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={toggleMenu}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Menu */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        className="relative w-full max-w-2xl glass rounded-3xl overflow-hidden shadow-2xl border border-white/10"
      >
        <Command>
          <div className="flex items-center px-4 py-4 border-b border-white/10">
            <Search className="text-white/40 mr-3" size={20} />
            <input
              autoFocus
              className="bg-transparent border-none outline-none text-white text-lg w-full placeholder:text-white/30"
              placeholder="Type a command or search..."
            />
            <div className="flex items-center gap-1 px-2 py-1 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/40 font-mono">
              <span>⌘</span><span>K</span>
            </div>
          </div>

          <div className="p-2 max-h-[60vh] overflow-y-auto">
            {COMMAND_ITEMS.map((group) => (
              <div key={group.group} className="mb-4">
                <div className="px-3 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
                  {group.group}
                </div>
                <Command.List>
                  {group.items.map((item) => (
                    <Command.Item
                      key={item.label}
                      onSelect={() => {
                        window.location.href = item.href;
                        setIsOpen(false);
                      }}
                      className="flex items-center justify-between px-3 py-3 rounded-xl text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/5 rounded-lg group-hover:bg-zyreon-accent/20 transition-colors">
                          <item.icon size={18} className="text-white/60 group-hover:text-zyreon-accent" />
                        </div>
                        <div>
                          <div className="font-medium">{item.label}</div>
                          <div className="text-xs text-white/40">{item.description}</div>
                        </div>
                      </div>
                      <ArrowRight size={16} className="text-white/20 group-hover:text-white transition-colors" />
                    </Command.Item>
                  ))}
                </Command.List>
              </div>
            ))}
          </div>
        </Command>
      </motion.div>
    </div>
  );
}
