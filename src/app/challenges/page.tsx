import Link from 'next/link';
import { ArrowUpRight, Clock, Target, Zap } from 'lucide-react';
import { CHALLENGES } from '@/data/zyreon';

export const metadata = {
  title: 'Missions — applied AI builds | Zyreon',
  description: 'Complete practical AI engineering missions and get automated rubric-based feedback.',
};

export default function ChallengesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">Missions</p>
          <h1>Applied challenges, graded by rubric.</h1>
          <p className="lead">
            Step beyond theory. Rewrite weak prompts, catch subtle model hallucinations, and architect bounded agent loops.
          </p>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          <div className="cases" style={{ marginTop: 0 }}>
            {CHALLENGES.map((challenge) => (
              <article className="case" key={challenge.id}>
                <div>
                  <div className="case__kicker">{challenge.category}</div>
                  <div className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                    <Zap size={12} />
                    {challenge.xp} XP
                  </div>
                </div>

                <div>
                  <h3>{challenge.title}</h3>
                  <p className="mb-4">{challenge.description}</p>
                  <div className="flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.07em] text-[var(--muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Target size={13} />
                      {challenge.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} />
                      {challenge.time}
                    </span>
                  </div>
                </div>

                <div className="flex items-start lg:justify-end">
                  <Link href={`/challenges/${challenge.id}`} className="link-arrow">
                    Open mission <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
