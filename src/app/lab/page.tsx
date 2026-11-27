'use client';

import React, { useState, useMemo } from 'react';
import { Terminal, Cpu, BookOpen, Play, RotateCcw } from 'lucide-react';
import { ai } from '@/lib/ai';

const PROMPT_PRESETS = [
  {
    label: 'Structured JSON contract',
    system: 'You extract structured product requirements. Return valid JSON only with keys: problem, users, constraints.',
    prompt: 'We need an internal Slack bot that summarizes missed customer bug reports every Friday morning at 9am and tags engineering leads.',
  },
  {
    label: 'Edge-case audit',
    system: 'You are a principal AI engineer. Identify 3 failure modes and concrete mitigations.',
    prompt: 'Audit this workflow: a support agent auto-refunds any order under $100 whenever a customer writes "refund" in an email.',
  },
  {
    label: 'Explain with precision',
    system: 'Explain technical AI concepts clearly in under 140 words using one concrete code or architecture example.',
    prompt: 'Why does prompt caching reduce latency on repeated long system contexts?',
  },
];

const LAB_CONCEPTS = [
  {
    id: 'attention',
    title: 'Self-Attention',
    tag: 'Architecture',
    summary: 'Every token computes weighted relevance scores against every preceding token in parallel, resolving long-range references without recurrent bottlenecks.',
    failureMode: 'Lost-in-the-middle degradation when critical instructions are buried inside huge uncurated context dumps.',
    action: 'Put strict constraints near the top and end of your prompt.',
  },
  {
    id: 'tokens',
    title: 'Subword Tokenization',
    tag: 'Representation',
    summary: 'Language models read BPE/subword IDs, not characters or whole words. Punctuation, whitespace, and rare identifiers split into extra tokens.',
    failureMode: 'Assuming character-level arithmetic or counting letters works reliably without tool execution.',
    action: 'Inspect density in the Token Visualizer tab before locking schemas.',
  },
  {
    id: 'tools',
    title: 'Typed Tool Contracts',
    tag: 'Autonomy',
    summary: 'Models request external actions via JSON schemas. Validation, permission checks, and retry caps live in deterministic application code.',
    failureMode: 'Letting unvalidated model arguments mutate database or CRM state directly.',
    action: 'Enforce strict schemas and read-before-write gates on the server.',
  },
  {
    id: 'evals',
    title: 'Repeatable Evals',
    tag: 'Instrumentation',
    summary: 'An eval suite runs a fixed set of uncomfortable test inputs against prompt or model changes to surface silent regressions before shipping.',
    failureMode: 'Editing a prompt to fix one example while breaking three unseen edge cases.',
    action: 'Save 10 failing inputs as a permanent regression checklist.',
  },
];

function tokenizePreview(input: string): string[] {
  if (!input) return [];
  // Lightweight subword-like visual splitter (words, punctuation, whitespace chunks, long words split ~4 chars)
  const raw = input.match(/\s+|[A-Za-z0-9]+|[^\sA-Za-z0-9]/g) ?? [];
  const chunks: string[] = [];
  for (const part of raw) {
    if (/^\s+$/.test(part)) continue;
    if (part.length <= 5) {
      chunks.push(part);
    } else {
      for (let i = 0; i < part.length; i += 4) {
        chunks.push(part.slice(i, i + 4));
      }
    }
  }
  return chunks;
}

export default function LabPage() {
  const [activeTool, setActiveTool] = useState<'playground' | 'tokens' | 'concepts'>('playground');
  const [systemPrompt, setSystemPrompt] = useState(PROMPT_PRESETS[0].system);
  const [prompt, setPrompt] = useState(PROMPT_PRESETS[0].prompt);
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [tokenText, setTokenText] = useState(
    '{"role":"system","instruction":"Extract company, intent, and urgency from inbound leads without guessing missing fields."}'
  );

  const [selectedConceptId, setSelectedConceptId] = useState(LAB_CONCEPTS[0].id);

  const tokens = useMemo(() => tokenizePreview(tokenText), [tokenText]);
  const selectedConcept = LAB_CONCEPTS.find((c) => c.id === selectedConceptId) || LAB_CONCEPTS[0];

  const runPrompt = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const res = await ai.generateText(prompt, systemPrompt || undefined);
      setResponse(res.content);
    } catch (err) {
      setResponse(
        err instanceof Error
          ? `Simulation notice: ${err.message}`
          : 'Unable to reach AI inference.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="label">Research Facility</p>
              <h1>AI Lab</h1>
              <p className="lead">
                Test system prompts against live inference, inspect subword token splits, and explore core architectures.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Lab tools">
              {[
                { id: 'playground', label: 'Playground', icon: Terminal },
                { id: 'tokens', label: 'Tokens', icon: Cpu },
                { id: 'concepts', label: 'Concepts', icon: BookOpen },
              ].map((tool) => {
                const active = activeTool === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTool(tool.id as typeof activeTool)}
                    className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2.5 rounded-full border transition cursor-pointer ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                        : 'bg-transparent text-[var(--muted)] border-[var(--rule-strong)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <tool.icon size={14} />
                    {tool.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          {activeTool === 'playground' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-6">
                <div className="p-6 md:p-8 surface-card">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent)]">
                      01 &middot; Prompt Input
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PROMPT_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setSystemPrompt(preset.system);
                            setPrompt(preset.prompt);
                          }}
                          className="font-mono text-[10px] uppercase tracking-[0.06em] px-2.5 py-1 border border-[var(--rule-strong)] rounded-full text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)] mb-2">
                        System Instruction
                      </label>
                      <input
                        type="text"
                        value={systemPrompt}
                        onChange={(e) => setSystemPrompt(e.target.value)}
                        className="w-full p-3 bg-[var(--stone)]/50 border border-[var(--rule)] font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)] mb-2">
                        User Prompt
                      </label>
                      <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Enter a prompt to test..."
                        className="w-full h-40 p-4 bg-[var(--stone)]/50 border border-[var(--rule)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={runPrompt}
                        disabled={isLoading || !prompt.trim()}
                        className="btn btn--accent"
                      >
                        <Play size={15} />
                        {isLoading ? 'Running…' : 'Run Simulation'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 surface-stone min-h-[260px]">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--rule)]">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink)]">
                      02 &middot; Model Output
                    </span>
                    <button
                      type="button"
                      onClick={() => setResponse('')}
                      aria-label="Clear output"
                      className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      <RotateCcw size={15} />
                    </button>
                  </div>
                  <div className="font-mono text-sm leading-relaxed text-[var(--ink-soft)] whitespace-pre-wrap">
                    {response || (
                      <span className="text-[var(--faint)]">
                        Run a prompt above to inspect live model output.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-4 space-y-6">
                <div className="p-6 surface-stone">
                  <p className="label" style={{ marginBottom: '12px' }}>
                    Lab Guidelines
                  </p>
                  <ul className="system__list" style={{ marginTop: 0 }}>
                    <li>Test prompts against messy or incomplete inputs, not ideal examples.</li>
                    <li>Separate role and constraints in the system instruction from raw user data.</li>
                    <li>Verify structured outputs against your downstream schema before shipping.</li>
                  </ul>
                </div>

                <div className="p-6 surface-card">
                  <p className="label" style={{ marginBottom: '10px' }}>
                    Lab Status
                  </p>
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-700 mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    INFERENCE ROUTE READY
                  </div>
                  <p className="small muted m-0">
                    Requests route securely through <code>/api/ai</code> using server-configured credentials.
                  </p>
                </div>
              </aside>
            </div>
          )}

          {activeTool === 'tokens' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 p-6 md:p-8 surface-card">
                <p className="label" style={{ marginBottom: '10px' }}>
                  Subword Inspector
                </p>
                <h3 className="mb-4">See how text splits into tokens.</h3>
                <textarea
                  value={tokenText}
                  onChange={(e) => setTokenText(e.target.value)}
                  className="w-full h-36 p-4 bg-[var(--stone)]/50 border border-[var(--rule)] font-mono text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)] mb-6"
                  placeholder="Paste any prompt, JSON payload, or code snippet..."
                />

                <p className="label" style={{ marginBottom: '10px' }}>
                  Token Boundary Preview
                </p>
                <div className="flex flex-wrap gap-1.5 p-4 bg-[var(--stone)]/40 border border-[var(--rule)]">
                  {tokens.map((tok, idx) => (
                    <span
                      key={`${tok}-${idx}`}
                      className="px-2 py-0.5 font-mono text-xs border border-[var(--rule)] rounded-[2px]"
                      style={{
                        backgroundColor:
                          idx % 3 === 0
                            ? 'rgba(64, 64, 255, 0.10)'
                            : idx % 3 === 1
                            ? 'rgba(255, 231, 106, 0.45)'
                            : '#F8F6F1',
                      }}
                    >
                      {tok}
                    </span>
                  ))}
                  {tokens.length === 0 && (
                    <span className="font-mono text-xs text-[var(--faint)]">
                      Type above to inspect token slices.
                    </span>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="p-6 surface-stone">
                  <p className="label">Metrics</p>
                  <div className="grid grid-cols-2 gap-6 border-t border-[var(--rule)] pt-4">
                    <div>
                      <span className="kpi__n">{tokens.length}</span>
                      <span className="kpi__l">Estimated tokens</span>
                    </div>
                    <div>
                      <span className="kpi__n">{tokenText.length}</span>
                      <span className="kpi__l">Characters</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 surface-card">
                  <h4 className="mb-2">Why token boundaries matter</h4>
                  <p className="small muted m-0">
                    Punctuation-heavy JSON, verbose XML wrappers, and unpruned logs consume context window budget quickly. Keeping prompts tight improves both latency and instruction adherence.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTool === 'concepts' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 space-y-2">
                {LAB_CONCEPTS.map((c) => {
                  const active = c.id === selectedConcept.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedConceptId(c.id)}
                      className={`w-full text-left p-4 border transition cursor-pointer ${
                        active
                          ? 'bg-[var(--stone)] border-[var(--accent)]'
                          : 'bg-[var(--paper)] border-[var(--rule)] hover:border-[var(--rule-strong)]'
                      }`}
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--accent)] mb-1">
                        {c.tag}
                      </div>
                      <div className="font-medium text-[var(--ink)]">{c.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 p-8 surface-card">
                <p className="label">{selectedConcept.tag}</p>
                <h2 className="mb-4">{selectedConcept.title}</h2>
                <p className="lead mb-8">{selectedConcept.summary}</p>

                <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--rule)]">
                  <div>
                    <p className="label" style={{ marginBottom: '8px' }}>
                      Common failure mode
                    </p>
                    <p className="small text-[var(--ink-soft)] m-0">{selectedConcept.failureMode}</p>
                  </div>
                  <div>
                    <p className="label" style={{ marginBottom: '8px' }}>
                      What to do instead
                    </p>
                    <p className="small text-[var(--ink-soft)] m-0">{selectedConcept.action}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
