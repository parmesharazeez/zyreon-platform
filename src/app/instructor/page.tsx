import { Plus } from 'lucide-react';
import { WORKSHOPS } from '@/data/zyreon';

export default function InstructorDashboard() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="label">Instructor Hub</p>
              <h1>Course Studio</h1>
              <p className="lead">Manage workshop curricula, lesson completion, and rubric definitions.</p>
            </div>
            <button type="button" className="btn">
              <Plus size={15} />
              New workshop
            </button>
          </div>
        </div>
      </section>

      <section className="band--tight band--seam">
        <div className="wrap">
          <div className="kpis">
            <div className="kpi">
              <span className="kpi__n">2,090</span>
              <span className="kpi__l">Total learners</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">68%</span>
              <span className="kpi__l">Avg. completion</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">{WORKSHOPS.length}</span>
              <span className="kpi__l">Active workshops</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">1.2M</span>
              <span className="kpi__l">Total XP awarded</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--stone">
        <div className="wrap">
          <div className="surface-card overflow-hidden">
            <div className="p-6 border-b border-[var(--rule)] flex items-center justify-between">
              <h2 style={{ fontSize: '22px' }}>Published Workshops</h2>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Live Catalog
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--rule)] font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    <th className="px-6 py-4 font-normal">Workshop</th>
                    <th className="px-6 py-4 font-normal">Difficulty</th>
                    <th className="px-6 py-4 font-normal">Lessons</th>
                    <th className="px-6 py-4 font-normal">Reward</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--rule)] text-sm">
                  {WORKSHOPS.map((w) => (
                    <tr key={w.slug}>
                      <td className="px-6 py-4 font-medium">{w.title}</td>
                      <td className="px-6 py-4 font-mono text-xs uppercase text-[var(--muted)]">
                        {w.difficulty}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs">{w.lessons.length}</td>
                      <td className="px-6 py-4 font-mono text-xs text-[var(--accent)]">{w.xp} XP</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
