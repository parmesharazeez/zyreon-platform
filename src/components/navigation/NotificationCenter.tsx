'use client';

import React, { useState } from 'react';
import { Bell, CheckCircle, Trophy, Flame } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'achievement' | 'streak' | 'system';
  read: boolean;
  time: string;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Workshop Updated',
    message: 'AI Agents & Tool-Use module is live with interactive rubric checks.',
    type: 'system',
    read: false,
    time: 'Today',
  },
  {
    id: '2',
    title: 'Lab Ready',
    message: 'Token Visualizer and Prompt Playground are online.',
    type: 'achievement',
    read: false,
    time: '1h ago',
  },
];

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
        aria-label="Notifications"
      >
        <Bell size={18} />
        {notifications.some((n) => !n.read) && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--accent)] rounded-full" />
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-3 w-80 bg-[var(--paper)] border border-[var(--rule-strong)] shadow-xl z-50">
          <div className="p-3.5 border-b border-[var(--rule)] flex items-center justify-between bg-[var(--stone)]">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink)]">Updates</span>
            <button
              type="button"
              onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
              className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--accent)] hover:underline"
            >
              Mark all read
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={`p-3.5 border-b border-[var(--rule)] cursor-pointer transition-colors ${
                  n.read ? 'bg-[var(--paper)]' : 'bg-[var(--stone)]/60 hover:bg-[var(--stone)]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-1.5 border border-[var(--rule)] text-[var(--accent)] shrink-0">
                    {n.type === 'achievement' ? <Trophy size={13} /> : n.type === 'streak' ? <Flame size={13} /> : <CheckCircle size={13} />}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="text-sm font-medium text-[var(--ink)]">{n.title}</h4>
                      <span className="font-mono text-[10px] text-[var(--faint)]">{n.time}</span>
                    </div>
                    <p className="text-xs text-[var(--muted)] leading-relaxed m-0">{n.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
