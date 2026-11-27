'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot } from 'lucide-react';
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
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await ai.generateText(
        `User Question: ${input}\n\nContext of current lesson: ${lessonContext}`,
        `You are the Zyreon AI Tutor. The learner's name is ${userName}. Be concise, clear, and technical without fluff. Always tie your answer back to the lesson context.`
      );
      setMessages((prev) => [...prev, { role: 'assistant', content: response.content }]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach the AI tutor right now.';
      setMessages((prev) => [...prev, { role: 'assistant', content: msg }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <aside className="flex flex-col h-full p-6 border-t lg:border-t-0 lg:border-l border-[var(--rule)] bg-[var(--stone)]/40">
      <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[var(--rule)]">
        <div className="p-2 border border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--accent)]">
          <Bot size={18} />
        </div>
        <div>
          <h3 className="text-base font-medium">AI Tutor</h3>
          <p className="text-xs text-[var(--muted)] m-0">Grounded in this lesson</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-grow overflow-y-auto space-y-4 mb-4 pr-1 min-h-[240px]">
        {messages.length === 0 && (
          <div className="py-12 px-2 text-center">
            <Sparkles size={22} className="mx-auto mb-3 text-[var(--accent)]" />
            <p className="small muted mx-auto">
              Ask about any concept in this lesson, request a concrete example, or check your mission approach.
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className="w-7 h-7 rounded-full border border-[var(--rule-strong)] bg-[var(--paper)] flex items-center justify-center shrink-0 text-[var(--ink)]">
              {msg.role === 'user' ? <User size={13} /> : <Bot size={13} className="text-[var(--accent)]" />}
            </div>
            <div
              className={`max-w-[82%] p-3 text-sm leading-relaxed border rounded-[2px] ${
                msg.role === 'user'
                  ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                  : 'bg-[var(--paper)] text-[var(--ink-soft)] border-[var(--rule)]'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="text-xs font-mono uppercase tracking-[0.08em] text-[var(--muted)]">
            Thinking…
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
          className="w-full pl-3.5 pr-12 py-3 bg-[var(--paper)] border border-[var(--rule-strong)] rounded-[2px] text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          aria-label="Send question"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors disabled:opacity-40 cursor-pointer"
        >
          <Send size={15} />
        </button>
      </div>
    </aside>
  );
}
