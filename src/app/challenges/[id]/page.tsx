'use client';

import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { ai } from '@/lib/ai';
import { CHALLENGES } from '@/data/zyreon';

export default function ChallengeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const challengeId = params.id as string;
  const challenge = CHALLENGES.find((c) => c.id === challengeId) || CHALLENGES[0];

  const [submission, setSubmission] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<{ score: number; feedback: string; status: string } | null>(null);

  const handleSubmit = async () => {
    if (!submission.trim()) return;
    setIsEvaluating(true);
    try {
      const evaluation = await ai.generateJSON<{ score: number; feedback: string; status: string }>(
        `Evaluate this AI Challenge submission: "${challenge.title}"\n\nRequirements: ${challenge.requirements}\nSubmission: "${submission}"`,
        {
          score: 'number',
          feedback: 'string',
          status: 'string',
        },
        'You are the Zyreon Challenge Auditor. Be rigorous, technical, and constructive. Only set status to "Approved" if requirements are genuinely met.'
      );
      setResult(evaluation);
    } catch (err) {
      setResult({
        score: 0,
        feedback: err instanceof Error ? err.message : 'Audit service unavailable.',
        status: 'Needs-Work',
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <section className="band band--tight">
      <div className="wrap">
        <button
          type="button"
          onClick={() => router.push('/challenges')}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--muted)] hover:text-[var(--ink)] mb-10 cursor-pointer"
        >
          <ArrowLeft size={14} />
          Back to Missions
        </button>

        <div className="grid md:grid-cols-3 gap-10 items-start">
          <aside className="md:col-span-1 p-6 surface-stone">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent)] mb-4">
              <ShieldCheck size={15} />
              Mission Brief
            </div>
            <h1 className="text-2xl font-medium mb-3" style={{ fontSize: '26px' }}>
              {challenge.title}
            </h1>
            <p className="small muted mb-6">{challenge.description}</p>

            <div className="space-y-4 pt-4 border-t border-[var(--rule)]">
              <div>
                <p className="label" style={{ marginBottom: '4px' }}>
                  Reward
                </p>
                <div className="font-mono text-lg font-medium text-[var(--accent)]">
                  {challenge.xp} XP
                </div>
              </div>
              <div>
                <p className="label" style={{ marginBottom: '4px' }}>
                  Requirements
                </p>
                <p className="small text-[var(--ink-soft)] m-0">{challenge.requirements}</p>
              </div>
            </div>
          </aside>

          <div className="md:col-span-2 space-y-6">
            <div className="p-6 md:p-8 surface-card">
              <p className="label" style={{ marginBottom: '10px' }}>
                Input Brief
              </p>
              <div className="p-4 bg-[var(--stone)]/60 border border-[var(--rule)] font-mono text-sm text-[var(--ink)] mb-6">
                {challenge.initialPrompt}
              </div>

              <label className="block label" style={{ marginBottom: '10px' }}>
                Your Submission
              </label>
              <textarea
                value={submission}
                onChange={(e) => setSubmission(e.target.value)}
                placeholder="Write your architecture, prompt rewrite, or verified correction..."
                className="w-full h-56 p-4 bg-[var(--paper)] border border-[var(--rule-strong)] text-base text-[var(--ink)] outline-none focus:border-[var(--accent)] mb-5"
              />

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!submission.trim() || isEvaluating}
                className="btn btn--accent"
              >
                <Send size={15} />
                {isEvaluating ? 'Auditing…' : 'Submit for Audit'}
              </button>
            </div>

            {result && (
              <div
                className={`p-6 md:p-8 border bg-[var(--paper)] ${
                  result.status === 'Approved' ? 'border-emerald-700' : 'border-[var(--accent)]'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    {result.status === 'Approved' ? (
                      <CheckCircle size={20} className="text-emerald-700" />
                    ) : (
                      <AlertCircle size={20} className="text-[var(--accent)]" />
                    )}
                    <h3>{result.status === 'Approved' ? 'Mission Accomplished' : 'Audit Feedback'}</h3>
                  </div>
                  <div className="font-mono text-2xl font-medium text-[var(--accent)]">
                    {result.score}/100
                  </div>
                </div>
                <p className="small text-[var(--ink-soft)] m-0">{result.feedback}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
