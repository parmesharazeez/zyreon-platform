import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const skills = [
    { label: 'Prompt Engineering', percent: 85 },
    { label: 'Generative AI', percent: 60 },
    { label: 'AI Agents', percent: 40 },
    { label: 'Computer Vision', percent: 15 },
    { label: 'Neural Networks', percent: 90 },
  ];

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="label">Command Center</p>
              <h1>Welcome back, Architect.</h1>
              <p className="lead">Your active workshops, mission progress, and skill telemetry in one place.</p>
            </div>
            <div className="p-4 surface-stone flex items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.09em] text-[var(--muted)]">
                Current Level
              </span>
              <span className="font-mono text-2xl font-medium text-[var(--accent)]">LVL 08</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band--tight band--seam">
        <div className="wrap">
          <div className="kpis">
            <div className="kpi">
              <span className="kpi__n">12,840</span>
              <span className="kpi__l">Total XP</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">14</span>
              <span className="kpi__l">Day Streak</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">24</span>
              <span className="kpi__l">Achievements</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">6 / 12</span>
              <span className="kpi__l">Modules Completed</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--stone">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 p-8 surface-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="label" style={{ marginBottom: 0 }}>
                    Active Track
                  </span>
                  <span className="font-mono text-xs text-[var(--accent)]">Progress: 72%</span>
                </div>
                <h2 className="mb-4">AI Agents — Tool Contracts &amp; Action Loops</h2>
                <p className="text-[var(--ink-soft)] mb-8">
                  You are currently mapping typed tool schemas and failure recovery boundaries. Finish the module mission to complete this checkpoint.
                </p>
              </div>
              <div>
                <Link href="/workshops/ai-agents" className="btn btn--accent">
                  Continue learning <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="p-8 surface-card">
              <p className="label">Skill Map</p>
              <div className="space-y-5">
                {skills.map((skill) => (
                  <div key={skill.label}>
                    <div className="flex justify-between font-mono text-xs mb-1.5">
                      <span className="text-[var(--ink)]">{skill.label}</span>
                      <span className="text-[var(--muted)]">{skill.percent}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[var(--stone)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--accent)]"
                        style={{ width: `${skill.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
