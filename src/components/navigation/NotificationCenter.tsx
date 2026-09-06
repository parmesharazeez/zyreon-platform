'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle, Trophy, Flame, X } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'achievement' | 'streak' | 'system';
  read: boolean;
  time: string;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Achievement Unlocked!',
    message: 'You just earned the "First Step" badge.',
    type: 'achievement',
    read: false,
    time: '2m ago'
  },
  {
    id: '2',
    title: 'Streak Maintained',
    message: '7 days in a row! You are on fire.',
    type: 'streak',
    read: false,
    time: '1h ago'
  },
  {
    id: '3',
    title: 'New Workshop Available',
    message: 'AI Agents v2.0 is now live in the discovery tab.',
    type: 'system',
    read: true,
    time: '5h ago'
  }
];

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-white/70 hover:text-white transition-colors"
      >
        <Bell size={20} />
        {notifications.some(n => !n.read) && (
          <span className="absolute top-2 right-2 w-2 h-2 bg-zyreon-accent rounded-full" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="absolute right-0 top-full mt-4 w-80 glass rounded-3xl border border-white/10 overflow-hidden z-50 shadow-2xl"
          >
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <h3 className="font-bold">Notifications</h3>
              <button
                onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
                className="text-[10px] font-bold text-zyreon-accent uppercase tracking-widest hover:underline"
              >
                Mark all read
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-white/40 text-sm">
                  No notifications yet.
                </div>
              ) : (
                notifications.map(n => (
                  <div
                    key={n.id}
                    onClick={() => markAsRead(n.id)}
                    className={`p-4 border-b border-white/5 cursor-pointer transition-colors ${
                      n.read ? 'bg-transparent' : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        n.type === 'achievement' ? 'bg-blue-500/20 text-blue-400' :
                        n.type === 'streak' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-white/10 text-white/60'
                      }`}>
                        {n.type === 'achievement' ? <Trophy size={14} /> :
                         n.type === 'streak' ? <Flame size={14} /> :
                         <CheckCircle size={14} />}
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="text-sm font-bold">{n.title}</h4>
                          <span className="text-[10px] text-white/30">{n.time}</span>
                        </div>
                        <p className="text-xs text-white/60 leading-relaxed">{n.message}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
