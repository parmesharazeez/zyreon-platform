import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AGENCY_PILLARS, FOUNDER } from '@/data/zyreon';

export const metadata = {
  title: 'Services — Brand Marketing & Growth | Zyreon',
  description:
    'Brand positioning, creative content engines, and conversion growth systems built by Zyreon.',
};

const FLYWHEEL_NODES = [
  {
    step: '01 · Brand',
    title: 'Message & Story',
    detail: 'Positioning and narrative clarity around human outcomes.',
    dark: false,
    accentBorder: false,
  },
  {
    step: '02 · Media',
    title: 'Creative & Reach',
    detail: 'LinkedIn, @zyreon.co, and organic discovery engines.',
    dark: false,
    accentBorder: true,
  },
  {
    step: '03 · Growth',
    title: 'Trust & Pipeline',
    detail: 'Diagnostic funnels and single-truth CRM conversion loops.',
    dark: true,
    accentBorder: false,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">Capabilities</p>
          <h1>
            Where <span className="serif-em">strategy</span> meets creativity.
          </h1>
          <p className="lead">
            Every engagement aligns your message, your creative identity, and your pipeline into one growth system—designed to build recognition, earn trust, and transform lives.
          </p>
        </div>
      </section>

      <section className="band--tight band--seam">
        <div className="wrap">
          <div className="p-6 md:p-8 surface-stone">
            <div className="mb-6 max-w-2xl">
              <p className="label" style={{ marginBottom: '8px' }}>
                System Architecture
              </p>
              <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 32px)' }}>
                Message, audience, and purpose in one continuous loop.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-3 items-stretch">
              {FLYWHEEL_NODES.map((node, idx) => (
                <div key={node.step} className="contents">
                  <div
                    className={`p-5 border rounded-[2px] flex flex-col justify-between ${
                      node.dark
                        ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                        : node.accentBorder
                        ? 'bg-[var(--paper)] border-[var(--accent)]'
                        : 'bg-[var(--paper)] border-[var(--rule-strong)]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.1em] mb-2 block ${
                        node.dark ? 'text-[var(--marker)]' : 'text-[var(--accent)]'
                      }`}
                    >
                      {node.step}
                    </span>
                    <h3 className="text-lg mb-1.5">{node.title}</h3>
                    <p
                      className={`small m-0 ${
                        node.dark ? 'text-white/75' : 'text-[var(--muted)]'
                      }`}
                    >
                      {node.detail}
                    </p>
                  </div>

                  {idx < FLYWHEEL_NODES.length - 1 && (
                    <div
                      className="flex items-center justify-center text-[var(--accent)] py-1 md:py-0"
                      aria-hidden="true"
                    >
                      <ArrowRight size={18} className="hidden md:block" />
                      <ArrowDown size={18} className="md:hidden" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--muted)] mt-5 m-0">
              Loop feedback: Real client transformations continuously sharpen positioning and creative.
            </p>
          </div>
        </div>
      </section>

      <section className="band band--tight">
        <div className="wrap">
          <div className="systems-grid">
            {AGENCY_PILLARS.map((pillar) => (
              <article className="system" id={pillar.id} key={pillar.id}>
                <div className="system__side">
                  <p className="label">
                    {pillar.num} &middot; {pillar.kicker}
                  </p>
                  <h3>{pillar.title}</h3>
                  <div style={{ marginTop: '18px' }}>
                    <Link className="link-arrow" href={pillar.href}>
                      {pillar.cta} <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <div className="system__body">
                  <p>{pillar.summary}</p>
                  <ul className="system__list">
                    {pillar.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--stone">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Not sure which pillar is holding growth back?</h2>
            </div>
            <div>
              <p>
                Run the three-minute diagnostic or message {FOUNDER.name} directly on LinkedIn. You&rsquo;ll get a clear read on where message, creative, or conversion is leaking today.
              </p>
              <div className="hero__actions" style={{ marginTop: '22px' }}>
                <Link className="btn btn--accent" href="/contact">
                  Start brand diagnostic
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <a
                  className="btn btn--ghost"
                  href={FOUNDER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
