'use client';

import React, { useState } from 'react';

type MetricMode = 'trust' | 'efficiency';

interface Milestone {
  month: string;
  label: string;
  x: number;
  zyreonY: number;
  spikeY: number;
  zyreonScore: string;
  spikeScore: string;
  summary: string;
}

const MILESTONES: Record<MetricMode, Milestone[]> = {
  trust: [
    {
      month: 'M1',
      label: 'Clarify',
      x: 56,
      zyreonY: 205,
      spikeY: 162,
      zyreonScore: 'Foundation',
      spikeScore: 'Initial burst',
      summary:
        'Positioning sharpens around real human transformation while ad-only campaigns briefly spike on cold spend.',
    },
    {
      month: 'M3',
      label: 'Craft',
      x: 196,
      zyreonY: 166,
      spikeY: 184,
      zyreonScore: '2.1× recall',
      spikeScore: 'Fatigue sets in',
      summary:
        'Consistent founder-led storytelling on LinkedIn and @zyreon.co builds recognition; generic ad creative starts fatiguing.',
    },
    {
      month: 'M6',
      label: 'Amplify',
      x: 336,
      zyreonY: 112,
      spikeY: 198,
      zyreonScore: '4.4× inbound',
      spikeScore: 'Rising CAC',
      summary:
        'Message, audience, and content reinforce one another—warm inbound conversations grow without increasing ad spend.',
    },
    {
      month: 'M12',
      label: 'Compound',
      x: 476,
      zyreonY: 46,
      spikeY: 214,
      zyreonScore: '8.2× trust moat',
      spikeScore: 'Reset to zero',
      summary:
        'Brand authority and unified CRM loops generate predictable pipeline long after short-term campaign spikes fade.',
    },
  ],
  efficiency: [
    {
      month: 'M1',
      label: 'Audit',
      x: 56,
      zyreonY: 190,
      spikeY: 175,
      zyreonScore: 'Baseline',
      spikeScore: 'Baseline',
      summary:
        'Before fixing conversion friction and messaging, every channel pays full price for cold attention.',
    },
    {
      month: 'M3',
      label: 'Align',
      x: 196,
      zyreonY: 146,
      spikeY: 188,
      zyreonScore: '−28% friction',
      spikeScore: '+14% cost',
      summary:
        'Clear landing-page copy and diagnostic onboarding lift qualified conversation rate from existing traffic.',
    },
    {
      month: 'M6',
      label: 'Connect',
      x: 336,
      zyreonY: 96,
      spikeY: 202,
      zyreonScore: '−47% cost/lead',
      spikeScore: '+32% cost',
      summary:
        'Organic content warms outbound prospects before the first message ever lands, slashing acquisition friction.',
    },
    {
      month: 'M12',
      label: 'Scale',
      x: 476,
      zyreonY: 42,
      spikeY: 218,
      zyreonScore: '2.9× ROI lift',
      spikeScore: 'Auction squeeze',
      summary:
        'Compounding recognition turns every new creative touchpoint into cheaper, higher-trust client growth.',
    },
  ],
};

const PILLAR_BARS = [
  { label: 'Message Clarity', before: 34, after: 94 },
  { label: 'Audience Trust & Recall', before: 28, after: 89 },
  { label: 'Pipeline Conversion Flow', before: 31, after: 86 },
];

export default function GrowthGraphs() {
  const [mode, setMode] = useState<MetricMode>('trust');
  const [activeIndex, setActiveIndex] = useState(3);

  const points = MILESTONES[mode];
  const selected = points[activeIndex] || points[0];

  const zyreonPath = `M ${points[0].x} ${points[0].zyreonY} C 126 ${points[0].zyreonY - 6}, 136 ${points[1].zyreonY + 18}, ${points[1].x} ${points[1].zyreonY} S 276 ${points[2].zyreonY + 20}, ${points[2].x} ${points[2].zyreonY} S 416 ${points[3].zyreonY + 14}, ${points[3].x} ${points[3].zyreonY}`;
  const zyreonArea = `${zyreonPath} L ${points[3].x} 236 L ${points[0].x} 236 Z`;
  const spikePath = `M ${points[0].x} ${points[0].spikeY} L ${points[1].x} ${points[1].spikeY} L ${points[2].x} ${points[2].spikeY} L ${points[3].x} ${points[3].spikeY}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mt-8">
      {/* Left: Interactive Compounding Curve */}
      <div className="lg:col-span-7 p-6 md:p-8 surface-card flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <p className="label" style={{ marginBottom: '6px' }}>
                Growth Model
              </p>
              <h3>Compounding brand vs. campaign decay</h3>
            </div>

            <div className="flex gap-1 p-1 bg-[var(--stone)] rounded-full border border-[var(--rule)]">
              {[
                { id: 'trust', label: 'Trust & Inbound' },
                { id: 'efficiency', label: 'Conversion Lift' },
              ].map((tab) => {
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id as MetricMode)}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.08em] transition cursor-pointer ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--paper)]'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="w-full overflow-hidden">
            <svg
              viewBox="0 0 530 248"
              className="w-full h-auto"
              role="img"
              aria-label="Chart comparing Zyreon compounding growth system against short-term campaign decay over 12 months"
            >
              <defs>
                <linearGradient id="zyreonAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2448FF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#2448FF" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {[60, 120, 180, 232].map((y) => (
                <line
                  key={y}
                  x1="36"
                  y1={y}
                  x2="504"
                  y2={y}
                  stroke="rgba(18,18,16,0.12)"
                  strokeWidth="1"
                />
              ))}

              <path d={zyreonArea} fill="url(#zyreonAreaGrad)" />

              <path
                d={spikePath}
                fill="none"
                stroke="#727268"
                strokeWidth="1.75"
                strokeDasharray="5 5"
              />

              <path
                d={zyreonPath}
                fill="none"
                stroke="#2448FF"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {points.map((pt, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <g
                    key={pt.month}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    style={{ cursor: 'pointer' }}
                  >
                    {isSelected && (
                      <line
                        x1={pt.x}
                        y1="28"
                        x2={pt.x}
                        y2="232"
                        stroke="#2448FF"
                        strokeOpacity="0.28"
                        strokeWidth="1"
                      />
                    )}
                    <circle cx={pt.x} cy={pt.spikeY} r="4" fill="#727268" />
                    <circle
                      cx={pt.x}
                      cy={pt.zyreonY}
                      r={isSelected ? 7.5 : 5.5}
                      fill={isSelected ? '#FFE566' : '#F6F4EE'}
                      stroke="#2448FF"
                      strokeWidth="2.5"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Accessible milestone selector pills (works cleanly on mobile & keyboard) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3" role="group" aria-label="Select timeline milestone">
            {points.map((pt, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={pt.month}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`py-2 px-3 border text-left transition cursor-pointer rounded-[2px] ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--stone)]'
                      : 'border-[var(--rule)] bg-[var(--paper)] hover:border-[var(--rule-strong)]'
                  }`}
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--accent)]">
                    {pt.month}
                  </span>
                  <span className="block text-xs font-medium text-[var(--ink)]">
                    {pt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.07em]">
          <span className="inline-flex items-center gap-2 text-[var(--ink)]">
            <span className="w-3 h-[3px] bg-[var(--accent)] inline-block" />
            Zyreon System ({selected.zyreonScore})
          </span>
          <span className="inline-flex items-center gap-2 text-[var(--muted)]">
            <span className="w-3 h-[2px] border-t-2 border-dashed border-[var(--faint)] inline-block" />
            Ad-Only Spikes ({selected.spikeScore})
          </span>
        </div>
      </div>

      {/* Right: Dynamic Readout + Flywheel Bars */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="p-6 surface-card">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent)]">
              {selected.month} &middot; {selected.label}
            </span>
            <span className="px-2.5 py-0.5 bg-[var(--marker)] font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink)]">
              {selected.zyreonScore}
            </span>
          </div>
          <p className="small text-[var(--ink-soft)] m-0">{selected.summary}</p>
        </div>

        <div className="p-6 surface-card flex-grow flex flex-col justify-between">
          <div>
            <p className="label" style={{ marginBottom: '10px' }}>
              System Impact Benchmarks
            </p>
            <h4 className="mb-5">Before vs. after connecting all three pillars</h4>

            <div className="space-y-4">
              {PILLAR_BARS.map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between font-mono text-[11px] mb-1.5">
                    <span className="text-[var(--ink)]">{bar.label}</span>
                    <span className="text-[var(--accent)]">
                      {bar.before}% → {bar.after}%
                    </span>
                  </div>
                  <div className="relative h-2.5 bg-[var(--stone)] overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[var(--accent)] transition-all duration-500"
                      style={{ width: `${bar.after}%` }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 bg-[var(--ink)]/25 border-r border-[var(--ink)]"
                      style={{ width: `${bar.before}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.07em] text-[var(--faint)] mt-5 m-0">
            Illustrative agency trajectory across unified brand, content &amp; CRM sprints
          </p>
        </div>
      </div>
    </div>
  );
}
