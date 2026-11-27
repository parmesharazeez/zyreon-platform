import Link from 'next/link';
import { ArrowUpRight, Clock, Users, Zap } from 'lucide-react';

interface WorkshopCardProps {
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  skills: string[];
  slug: string;
  studentsCount?: string;
}

export default function WorkshopCard({
  title,
  description,
  duration,
  difficulty,
  xp,
  skills,
  slug,
  studentsCount = '1.2k learners',
}: WorkshopCardProps) {
  return (
    <article className="card h-full justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="card__tag">{difficulty}</span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
            <Zap size={12} className="text-[var(--accent)]" />
            {xp} XP
          </span>
        </div>

        <h3 className="mb-2.5 text-[var(--ink)]">{title}</h3>
        <p className="mb-5">{description}</p>

        <div className="flex flex-wrap items-center gap-4 mb-5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} />
            {duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users size={13} />
            {studentsCount}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {skills.map((skill) => (
            <span
              key={skill}
              className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)] border border-[var(--rule)] rounded-full px-2.5 py-1"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="card__foot pt-4 border-t border-[var(--rule)]">
        <Link href={`/workshops/${slug}`} className="link-arrow">
          Start workshop <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
