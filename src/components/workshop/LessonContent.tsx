'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { ai } from '@/lib/ai';

interface LessonContentProps {
  title: string;
  content: string;
  mission: {
    question: string;
    criteria: string;
  };
}

export default function LessonContent({ title, content, mission }: LessonContentProps) {
  const [submission, setSubmission] = useState('');
  const [feedback, setFeedback] = useState<{ content: string; isCorrect: boolean } | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const handleSubmit = async () => {
    setIsEvaluating(true);
    try {
      const response = await ai.generateJSON(
        `Evaluate this student's response to the mission: "${mission.question}"\n\nStudent's answer: "${submission}"\n\nCriteria: ${mission.criteria}`,
        {
          feedback: 'string',
          isCorrect: 'boolean'
        },
        'You are an expert AI grader for Zyreon. Be precise, encouraging, and a bit edgy (Gen-Z style). If the answer is partially correct, provide constructive feedback.'
      );
      setFeedback(response);
    } catch (error) {
      setFeedback({ content: "My brain just glitched. Could you try submitting again?", isCorrect: false });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-12 leading-tight">
          {title}
        </h1>

        <div className="prose prose-invert max-w-none text-lg text-white/70 leading-relaxed mb-24 space-y-8">
          {/* Simple Markdown-like rendering for now */}
          {content.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-[2.5rem] border border-zyreon-accent/30 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4">
            <div className="px-3 py-1 bg-zyreon-accent text-black rounded-full text-[10px] font-bold uppercase tracking-widest">
              Mission
            </div>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-zyreon-accent/20 rounded-2xl text-zyreon-accent">
              <Sparkles size={24} />
            </div>
            <h3 className="text-2xl font-bold">Apply your knowledge</h3>
          </div>

          <p className="text-xl text-white/80 mb-8 leading-relaxed">
            {mission.question}
          </p>

          <div className="relative mb-8">
            <textarea
              value={submission}
              onChange={(e) => setSubmission(e.target.value)}
              placeholder="Write your response here..."
              className="w-full h-40 p-6 glass rounded-3xl border border-white/10 outline-none focus:border-zyreon-accent/50 transition-all text-lg"
            />
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={handleSubmit}
              disabled={!submission.trim() || isEvaluating}
              className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              {isEvaluating ? 'Evaluating...' : 'Submit Mission'}
            </button>
          </div>

          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-8 p-6 rounded-2xl border flex gap-4 ${
                  feedback.isCorrect ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'
                }`}
              >
                <div className="shrink-0">
                  {feedback.isCorrect ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                </div>
                <div>
                  <h4 className="font-bold mb-1">{feedback.isCorrect ? 'Mission Accomplished!' : 'Not quite there yet'}</h4>
                  <p className="text-sm opacity-80 leading-relaxed">{feedback.content}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
