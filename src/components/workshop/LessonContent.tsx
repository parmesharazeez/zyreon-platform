'use client';

import React, { useState } from 'react';
import { CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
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
  const [feedback, setFeedback] = useState<{ feedback: string; isCorrect: boolean } | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const handleSubmit = async () => {
    if (!submission.trim()) return;
    setIsEvaluating(true);
    try {
      const response = await ai.generateJSON<{ feedback?: string; content?: string; isCorrect: boolean }>(
        `Evaluate this student's response to the mission: "${mission.question}"\n\nStudent's answer: "${submission}"\n\nCriteria: ${mission.criteria}`,
        {
          feedback: 'string',
          isCorrect: 'boolean',
        },
        'You are an expert AI grader for Zyreon. Be concise, precise, and constructive.'
      );
      setFeedback({
        feedback: response.feedback || response.content || 'Evaluation complete.',
        isCorrect: Boolean(response.isCorrect),
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Could not reach the evaluation service. Check your AI API key and try again.';
      setFeedback({ feedback: message, isCorrect: false });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="flex-grow overflow-y-auto p-6 md:p-10">
      <div className="max-w-2xl mx-auto">
        <p className="label">Lesson</p>
        <h1 className="text-3xl md:text-5xl font-medium tracking-tight mb-8">{title}</h1>

        <div className="prose mb-12 space-y-5">
          {content.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <section className="p-6 md:p-8 bg-[var(--stone)] border border-[var(--rule-strong)] rounded-[2px]">
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent)]">
              <Sparkles size={14} />
              Applied Mission
            </span>
          </div>

          <h3 className="mb-3">Apply what you just read</h3>
          <p className="text-[var(--ink-soft)] mb-6">{mission.question}</p>

          <textarea
            value={submission}
            onChange={(e) => setSubmission(e.target.value)}
            placeholder="Write your answer here..."
            className="w-full min-h-[130px] p-4 bg-[var(--paper)] border border-[var(--rule-strong)] rounded-[2px] text-[var(--ink)] text-base outline-none focus:border-[var(--accent)] mb-5"
          />

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!submission.trim() || isEvaluating}
            className="btn btn--accent"
          >
            {isEvaluating ? 'Evaluating…' : 'Submit Mission'}
          </button>

          {feedback && (
            <div
              className={`mt-6 p-4 border rounded-[2px] flex gap-3 bg-[var(--paper)] ${
                feedback.isCorrect ? 'border-emerald-700 text-emerald-900' : 'border-[var(--accent)] text-[var(--ink)]'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {feedback.isCorrect ? <CheckCircle size={18} /> : <AlertCircle size={18} className="text-[var(--accent)]" />}
              </div>
              <div>
                <h4 className="font-medium mb-1">
                  {feedback.isCorrect ? 'Mission accomplished' : 'Feedback'}
                </h4>
                <p className="small muted m-0">{feedback.feedback}</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
