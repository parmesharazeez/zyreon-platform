import Link from 'next/link';
import { ArrowUpRight, Clock, Trophy, Zap } from 'lucide-react';
import { QUIZZES } from '@/data/zyreon';

export const metadata = {
  title: 'Diagnostic Quizzes — prove mastery | Zyreon',
  description: 'Check your understanding of AI fundamentals, structured prompting, generative models, and autonomous agents.',
};

export default function QuizzesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">Diagnostics</p>
          <h1>Prove your mastery.</h1>
          <p className="lead">
            Short diagnostic checks with instant explanations when an assumption breaks.
          </p>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          <div className="cases" style={{ marginTop: 0 }}>
            {QUIZZES.map((quiz) => (
              <article className="case" key={quiz.id}>
                <div>
                  <div className="case__kicker">{quiz.tag}</div>
                  <div className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]">
                    <Trophy size={12} />
                    {quiz.xp} XP
                  </div>
                </div>

                <div>
                  <h3>{quiz.title}</h3>
                  <p className="mb-4">{quiz.description}</p>
                  <div className="flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.07em] text-[var(--muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} />
                      {quiz.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Zap size={13} />
                      {quiz.questions.length} questions
                    </span>
                  </div>
                </div>

                <div className="flex items-start lg:justify-end">
                  <Link href={`/quizzes/${quiz.id}`} className="link-arrow">
                    Start quiz <ArrowUpRight size={14} aria-hidden="true" />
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
