'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Terminal, Cpu, Zap, Play, RotateCcw, Info } from 'lucide-react';
import { ai } from '@/lib/ai';
import FocusOrb from '@/components/ui/FocusOrb';

export default function LabPage() {
  const [activeTool, setActiveTool] = useState<'playground' | 'tokens' | 'concepts'>('playground');
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const runPrompt = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const res = await ai.generateText(prompt, 'You are the Zyreon AI Research Assistant. Provide technical, deep, and precise answers for a researcher in the AI Lab.');
      setResponse(res.content);
    } catch (e) {
      setResponse('Error in simulation: Connection lost to the AI core.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zyreon-black text-white relative overflow-hidden">
      {/* Background Orb - Lab Version */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <FocusOrb />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 text-zyreon-accent mb-4">
              <FlaskConical size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">Research Facility</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">AI <span className="text-zyreon-accent">Lab</span></h1>
          </div>
          <div className="flex glass p-1 rounded-full border border-white/10">
            {[
              { id: 'playground', label: 'Playground', icon: Terminal },
              { id: 'tokens', label: 'Tokens', icon: Cpu },
              { id: 'concepts', label: 'Concepts', icon: Info },
            ].map(tool => (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id as any)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTool === tool.id ? 'bg-white text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                <tool.icon size={16} />
                {tool.label}
              </button>
            ))}
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Tool Area */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {activeTool === 'playground' && (
                <motion.div
                  key="playground"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div className="glass p-8 rounded-[3rem] border border-white/10">
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <Terminal size={24} className="text-zyreon-accent" />
                      Prompt Playground
                    </h3>
                    <div className="space-y-4">
                      <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Enter a complex prompt to test..."
                        className="w-full h-48 p-6 bg-black/40 rounded-3xl border border-white/10 outline-none focus:border-zyreon-accent/50 transition-all text-lg font-mono"
                      />
                      <div className="flex justify-end">
                        <button
                          onClick={runPrompt}
                          disabled={isLoading || !prompt.trim()}
                          className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zyreon-accent transition-all flex items-center gap-2 disabled:opacity-50"
                        >
                          {isLoading ? 'Processing...' : <><Play size={20} /> Run Simulation</>}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="glass p-8 rounded-[3rem] border border-white/10 min-h-[400px]">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold flex items-center gap-3">
                        <Zap size={20} className="text-zyreon-accent" />
                        Output
                      </h3>
                      <button
                        onClick={() => setResponse('')}
                        className="p-2 text-white/40 hover:text-white transition-colors"
                      >
                        <RotateCcw size={18} />
                      </button>
                    </div>
                    <div className="text-lg leading-relaxed text-white/80 font-mono whitespace-pre-wrap">
                      {response || <span className="text-white/20 italic">No data returned from simulation...</span>}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTool === 'tokens' && (
                <motion.div
                  key="tokens"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass p-12 rounded-[3rem] border border-white/10 text-center"
                >
                  <Cpu size={64} className="mx-auto mb-6 text-zyreon-accent" />
                  <h3 className="text-3xl font-bold mb-4">Token Visualizer</h3>
                  <p className="text-white/50 text-lg max-w-xl mx-auto mb-12">
                    Understanding how AI breaks down text into tokens is key to prompt engineering.
                    <br /><br />
                    Coming soon: Interactive tokenizer with real-time BPE visualization.
                  </p>
                  <div className="p-8 bg-black/40 rounded-3xl border border-white/10 text-white/20 font-mono">
                    [Module under construction: BPE-Visualizer-v1]
                  </div>
                </motion.div>
              )}

              {activeTool === 'concepts' && (
                <motion.div
                  key="concepts"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass p-12 rounded-[3rem] border border-white/10 text-center"
                >
                  <Info size={64} className="mx-auto mb-6 text-zyreon-accent" />
                  <h3 className="text-3xl font-bold mb-4">Concept Explorer</h3>
                  <p className="text-white/50 text-lg max-w-xl mx-auto mb-12">
                    Navigate the complex web of AI theories, from Backpropagation to Chain-of-Thought reasoning.
                    <br /><br />
                    Coming soon: Interactive 3D knowledge graph.
                  </p>
                  <div className="p-8 bg-black/40 rounded-3xl border border-white/10 text-white/20 font-mono">
                    [Module under construction: Knowledge-Graph-v1]
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Side Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass p-6 rounded-3xl border border-white/10">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Zap size={18} className="text-zyreon-accent" />
                Lab Guidelines
              </h3>
              <ul className="space-y-3 text-sm text-white/60">
                <li className="flex gap-2">
                  <span className="text-zyreon-accent">•</span>
                  Test prompts for edge cases.
                </C-L>
                <li className="flex gap-2">
                  <span className="text-zyreon-accent">•</span>
                  Experiment with temperature.
                </C-L>
                <li className="flex gap-2">
                  <span className="text-zyreon-accent">•</span>
                  Verify output against ground truth.
                </C-L>
              </ul>
            </div>
            <div className="glass p-6 rounded-3xl border border-white/10 relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 text-white/5 rotate-12">
                <FlaskConical size={120} />
              </div>
              <h3 className="font-bold mb-2">Lab Status</h3>
              <div className="flex items-center gap-2 text-xs text-green-400 font-mono">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                CORE STABLE
              </div>
              <div className="mt-4 text-[10px] font-mono text-white/30 uppercase tracking-widest">
                Uptime: 99.99% <br />
                Latency: 142ms
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
