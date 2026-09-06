'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, RotateCcw, User, Bot } from 'lucide-react';
import { ai } from '@/lib/ai';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AITutorProps {
  lessonContext: string;
  userName: string;
}

export default function AITutor({ lessonContext, userName }: AITutorProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await ai.generateText(
        `User Question: ${input}\n\nContext of current lesson: ${lessonContext}`,
        `You are the Zyreon AI Tutor. The student's name is ${userName}.
        Be premium, concise, and encouraging.
        Use markdown for formatting.
        Always relate the answer back to the lesson context.
        Avoid corporate jargon; use a modern, intelligent, yet accessible tone.`
      );

      setMessages(prev => [...prev, { role: 'assistant', content: response.content }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having a moment of digital static. Please try again in a second." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full p-6 border-l border-white/10 bg-zyreon-dark/30">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-zyreon-accent/20 rounded-xl text-zyreon-accent">
          <Bot size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold">AI Tutor</h3>
          <p className="text-xs text-white/40">Ready to help you master this lesson</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-grow overflow-y-auto space-y-6 mb-6 pr-4 custom-scrollbar">
        {messages.length === 0 && (
          <div className="text-center py-20 px-4">
            <Sparkles size={32} className="mx-auto mb-4 text-zyreon-accent/40" />
            <p className="text-white/40 text-sm leading-relaxed">
              Ask me anything about the current lesson. I can explain concepts, give examples, or quiz you.
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={i}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-white/10' : 'bg-zyreon-accent/20 text-zyreon-accent'
            }`}>
              {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' ? 'bg-white/10 text-white' : 'bg-white/5 text-white/80 border border-white/10'
            }`}>
              {msg.content}
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-zyreon-accent/20 text-zyreon-accent flex items-center justify-center shrink-0">
              <Bot size={14} />
            </div>
            <div className="bg-white/5 p-3 rounded-2xl flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask your tutor..."
          className="w-full pl-4 pr-12 py-4 glass rounded-2xl border border-white/10 outline-none focus:border-zyreon-accent/50 transition-all text-sm"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white text-black rounded-xl hover:bg-zyreon-accent transition-colors disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
