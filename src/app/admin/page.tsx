import { Settings, Search } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="label">System Administration</p>
              <h1>Global Control</h1>
              <p className="lead">Platform telemetry, active learner cohorts, and system configuration.</p>
            </div>
            <button type="button" className="btn btn--ghost">
              <Settings size={15} />
              System Config
            </button>
          </div>
        </div>
      </section>

      <section className="band--tight band--seam">
        <div className="wrap">
          <div className="kpis">
            <div className="kpi">
              <span className="kpi__n">1,402</span>
              <span className="kpi__l">Active learners</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">99.9%</span>
              <span className="kpi__l">Infrastructure health</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">42</span>
              <span className="kpi__l">Countries represented</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">6</span>
              <span className="kpi__l">Published tracks</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--stone">
        <div className="wrap">
          <div className="surface-card overflow-hidden">
            <div className="p-6 border-b border-[var(--rule)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 style={{ fontSize: '22px' }}>User Management</h2>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={16} />
                <input
                  type="text"
                  placeholder="Search learners..."
                  className="field pl-6"
                  style={{ fontSize: '14px' }}
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--rule)] font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    <th className="px-6 py-4 font-normal">User</th>
                    <th className="px-6 py-4 font-normal">Role</th>
                    <th className="px-6 py-4 font-normal">Level</th>
                    <th className="px-6 py-4 font-normal">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--rule)] text-sm">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i}>
                      <td className="px-6 py-4 font-medium">Member 0{i}</td>
                      <td className="px-6 py-4 font-mono text-xs uppercase text-[var(--muted)]">
                        {i === 1 ? 'Admin' : 'Learner'}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-[var(--accent)]">LVL {i * 4}</td>
                      <td className="px-6 py-4 font-mono text-xs text-emerald-700">Active</td>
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
