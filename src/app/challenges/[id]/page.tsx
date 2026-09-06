'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, CheckCircle, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { ai } from '@/lib/ai';

const CHALLENGE_DATA: Record<string, any> = {
  'prompt-hacker': {
    title: 'Prompt Hacker',
    description: 'Analyze a weak prompt and rewrite it to achieve 10x better results using advanced techniques.',
    requirements: 'Your rewrite must include a clear persona, structured constraints, and a specific output format.',
    xpReward: 1000,
    initialPrompt: 'Write a blog post about AI.'
  },
  'hallucination-hunter': {
    title: 'Hallucination Hunter',
    description: 'Identify subtle inaccuracies in an AI output and provide the verified correction.',
    requirements: 'Provide the exact quote of the hallucination and a cited correction.',
    xpReward: 800,
    initialPrompt: 'AI output: "The first neural network was created by Alan Turing in 1940 using a mechanical relay system."'
  },
  'agent-architect': {
    title: 'Agent Architect',
    description: 'Design a multi-agent workflow to solve a complex business problem.',
    requirements: 'Submit a detailed map of the reasoning loop, tool-use triggers, and hand-off logic.',
    xpReward: 2000,
    initialPrompt: 'Scenario: Automate a full B2B lead generation and qualification pipeline.'
  },
  'mini-ai-tool': {
    title: 'AI Tool Builder',
    description: 'Build a functional mini AI utility that solves a specific problem.',
    requirements: 'Submit the core logic (pseudo-code or actual code) and a description of the prompt chain.',
    xpReward: 3000,
    initialPrompt: 'Tool Idea: A personal learning assistant that converts long YouTube videos into structured flashcards.'
  }
};

export default function ChallengePage() {
  const params = useParams();
  const router = useRouter();
  const challengeId = params.id as string;
  const challenge = CHALLENGE_DATA[challengeId] || CHALLENGE_DATA['prompt-hacker'];

  const [submission, setSubmission] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<{ score: number, feedback: string, status: string } | null>(null);

  const handleSubmit = async () => {
    setIsEvaluating(true);
    try {
      const evaluation = await ai.generateJSON(
        `Evaluate this AI Challenge submission: "${challenge.title}"\n\nRequirements: ${challenge.requirements}\nSubmission: "${submission}"`,
        {
          score: 'number',
          feedback: 'string',
          status: 'string' // Approved, Needs-Work, Rejected
        },
        'You are the Zyreon Challenge Auditor. Be rigorous, technical, and high-standard. Only approve if requirements are fully met. Provide detailed feedback.'
      );
      setResult(evaluation);
    } catch (error) {
      setResult({ score: 0, feedback: "Audit system error. Please try again.", status: 'Rejected' });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="min-h-screen bg-zyreon-black text-white px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.push('/challenges')}
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Missions
        </button>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <div className="glass p-8 rounded-3xl border border-white/10 sticky top-32">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-zyreon-accent/20 rounded-xl text-zyreon-accent">
                  <ShieldCheck size={20} />
                </div>
                <h3 className="font-bold">Mission Brief</h3>
              </div>
              <h2 className="text-2xl font-bold mb-4">{challenge.title}</h2>
              <p className="text-white/50 text-sm leading-relaxed mb-6">{challenge.description}</p>
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Reward</div>
                  <div className="text-xl font-bold text-zyreon-accent">{challenge.xpReward} XP</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Requirements</div>
                  <p className="text-sm text-white/70 leading-relaxed">{challenge.requirements}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-8">
            <div className="glass p-8 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles size={20} className="text-zyreon-accent" />
                <h3 className="text-xl font-bold">Input Prompt</h3>
              </div>
              <div className="p-6 bg-black/40 rounded-2xl border border-white/10 font-mono text-sm text-white/70 mb-8">
                {challenge.initialPrompt}
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-white/50">Your Submission</label>
                <textarea
                  value={submission}
                  onChange={(e) => setSubmission(e.target.value)}
                  placeholder="Enter your solution here..."
                  className="w-full h-64 p-6 glass rounded-3xl border border-white/10 outline-none focus:border-zyreon-accent/50 transition-all text-lg"
                />
                <button
                  onClick={handleSubmit}
                  disabled={!submission.trim() || isEvaluating}
                  className="w-full py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isEvaluating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      Auditing...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Submit for Audit
                    </>
                  )}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-8 rounded-3xl border flex flex-col gap-6 ${
                    result.status === 'Approved' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {result.status === 'Approved' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                      <h3 className="text-2xl font-bold">{result.status === 'Approved' ? 'Mission Accomplished' : 'Audit Failed'}</h3>
                    </div>
                    <div className="text-3xl font-black">{result.score}/100</div>
                  </div>
                  <div className="p-6 bg-black/30 rounded-2xl border border-white/10 text-white/80 leading-relaxed italic">
                    "{result.feedback}"
                  </div>
                  {result.status === 'Approved' && (
                    <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest animate-pulse">
                      <Trophy size={16} />
                      +{challenge.xpReward} XP awarded to profile
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Trophy } from 'lucide-react';
