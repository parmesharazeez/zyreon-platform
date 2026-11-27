export default function ProfilePage() {
  const skills = [
    { name: 'Prompt Engineering', level: 85 },
    { name: 'Generative AI', level: 60 },
    { name: 'AI Agents', level: 40 },
    { name: 'Computer Vision', level: 15 },
    { name: 'Neural Networks', level: 90 },
  ];

  const achievements = [
    { title: 'First Step', description: 'Completed your first lesson', rarity: 'Common' },
    { title: 'On Fire', description: 'Maintained a 7-day streak', rarity: 'Rare' },
    { title: 'Quiz Master', description: 'Scored 90%+ on diagnostic quizzes', rarity: 'Rare' },
    { title: 'Architect', description: 'Designed a bounded agent workflow', rarity: 'Milestone' },
  ];

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">Learner Profile</p>
          <h1>Builder Record</h1>
          <p className="lead">Verified skills, workshop milestones, and diagnostic progress.</p>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <aside className="space-y-6">
              <div className="p-6 surface-stone">
                <p className="label">Identity</p>
                <h2 className="mb-2" style={{ fontSize: '26px' }}>
                  Zyreon Architect
                </h2>
                <p className="small muted mb-4">AI Systems Track</p>
                <div className="flex gap-3 font-mono text-xs uppercase tracking-[0.08em]">
                  <span className="px-3 py-1 border border-[var(--rule-strong)]">LVL 08</span>
                  <span className="px-3 py-1 border border-[var(--accent)] text-[var(--accent)]">
                    1,840 XP
                  </span>
                </div>
              </div>

              <div className="p-6 surface-card space-y-3">
                <p className="label">Telemetry</p>
                <div className="flex justify-between small border-t border-[var(--rule)] pt-3">
                  <span className="muted">Daily Streak</span>
                  <strong>12 Days</strong>
                </div>
                <div className="flex justify-between small border-t border-[var(--rule)] pt-3">
                  <span className="muted">Workshops Done</span>
                  <strong>6 / 12</strong>
                </div>
                <div className="flex justify-between small border-t border-[var(--rule)] pt-3">
                  <span className="muted">Quizzes Passed</span>
                  <strong>18</strong>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-2 space-y-10">
              <div>
                <p className="label">Skill Map</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {skills.map((skill) => (
                    <div key={skill.name} className="p-5 surface-card">
                      <div className="flex justify-between font-mono text-xs mb-2">
                        <span>{skill.name}</span>
                        <span className="text-[var(--accent)]">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-[var(--stone)]">
                        <div
                          className="h-full bg-[var(--accent)]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="label">Milestones</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {achievements.map((ach) => (
                    <div key={ach.title} className="p-5 surface-stone">
                      <div className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--accent)] mb-1">
                        {ach.rarity}
                      </div>
                      <h4 className="mb-1">{ach.title}</h4>
                      <p className="small muted m-0">{ach.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
