'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle, Circle, Lock, ArrowLeft } from 'lucide-react';
import type { LessonData } from '@/data/zyreon';

interface WorkshopRoadmapProps {
  workshopTitle: string;
  lessons: LessonData[];
  currentLessonId: string;
  onLessonSelect: (id: string) => void;
}

export default function WorkshopRoadmap({
  workshopTitle,
  lessons,
  currentLessonId,
  onLessonSelect,
}: WorkshopRoadmapProps) {
  const sorted = [...lessons].sort((a, b) => a.order - b.order);

  return (
    <aside className="flex flex-col h-full p-6 border-b lg:border-b-0 lg:border-r border-[var(--rule)] bg-[var(--stone)]/60">
      <div className="mb-6">
        <Link
          href="/workshops"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] hover:text-[var(--ink)] no-underline mb-4"
        >
          <ArrowLeft size={13} />
          All workshops
        </Link>
        <p className="label" style={{ marginBottom: '6px' }}>
          Curriculum
        </p>
        <h2 className="text-xl font-medium tracking-tight">{workshopTitle}</h2>
      </div>

      <div className="flex flex-col gap-3">
        {sorted.map((lesson, index) => {
          const isActive = lesson.id === currentLessonId;
          return (
            <button
              key={lesson.id}
              type="button"
              disabled={lesson.locked}
              onClick={() => !lesson.locked && onLessonSelect(lesson.id)}
              className={`w-full text-left p-3.5 border transition flex items-start gap-3 rounded-[2px] ${
                isActive
                  ? 'bg-[var(--paper)] border-[var(--accent)]'
                  : 'bg-transparent border-[var(--rule)] hover:border-[var(--rule-strong)]'
              } ${lesson.locked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <span className="mt-0.5 shrink-0 text-[var(--accent)]">
                {lesson.completed ? (
                  <CheckCircle size={16} />
                ) : lesson.locked ? (
                  <Lock size={16} className="text-[var(--muted)]" />
                ) : (
                  <Circle size={16} className={isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'} />
                )}
              </span>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--muted)] mb-1">
                  Lesson 0{index + 1}
                </div>
                <div className="text-sm font-medium text-[var(--ink)] leading-snug">
                  {lesson.title}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
