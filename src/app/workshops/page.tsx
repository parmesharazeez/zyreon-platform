'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import WorkshopCard from '@/components/landing/WorkshopCard';
import { WORKSHOPS } from '@/data/zyreon';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;

export default function WorkshopsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('All');

  const filteredWorkshops = WORKSHOPS.filter((w) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      w.title.toLowerCase().includes(q) ||
      w.description.toLowerCase().includes(q) ||
      w.skills.some((s) => s.toLowerCase().includes(q));
    const matchesDifficulty = filterDifficulty === 'All' || w.difficulty === filterDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">Curriculum</p>
          <h1>Interactive workshops, built to ship.</h1>
          <p className="lead">
            Six focused tracks taking you from neural foundations and prompt contracts to full-stack apps and evaluated agent workflows.
          </p>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-10">
            <div className="relative flex-grow max-w-md">
              <Search
                className="absolute left-0 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                size={18}
              />
              <input
                type="text"
                placeholder="Search workshops or skills..."
                className="field pl-7"
                style={{ fontSize: '16px' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by difficulty">
              {DIFFICULTIES.map((diff) => {
                const active = filterDifficulty === diff;
                return (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setFilterDifficulty(diff)}
                    className={`font-mono text-[11px] uppercase tracking-[0.08em] px-4 py-2 rounded-full border transition cursor-pointer ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                        : 'bg-transparent text-[var(--muted)] border-[var(--rule-strong)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {diff}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredWorkshops.length > 0 ? (
            <div className="cards" style={{ marginTop: 0 }}>
              {filteredWorkshops.map((workshop) => (
                <WorkshopCard
                  key={workshop.slug}
                  title={workshop.title}
                  description={workshop.description}
                  duration={workshop.duration}
                  difficulty={workshop.difficulty}
                  xp={workshop.xp}
                  skills={workshop.skills}
                  slug={workshop.slug}
                  studentsCount={workshop.studentsCount}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 border-t border-b border-[var(--rule)] text-center">
              <p className="label">No matches</p>
              <h3 className="mb-2">No workshops match that filter.</h3>
              <p className="muted small mx-auto">
                Clear the search or switch back to All difficulty levels.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
