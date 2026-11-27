import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AGENCY_METHOD, AGENCY_PILLARS, FOUNDER, TRANSFORMATIONS } from '@/data/zyreon';
import GrowthGraphs from '@/components/agency/GrowthGraphs';
import EmailLink from '@/components/ui/EmailLink';
import { InstagramIcon } from '@/components/ui/SocialIcons';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8 hero__inner">
              <p className="label">Brand marketing &amp; growth agency</p>
              <h1>
                Strategy meets <span className="serif-em">creativity</span> to transform lives.
              </h1>
              <p className="lead">
                Zyreon builds brand marketing that connects message, audience, and purpose—turning meaningful businesses into trusted movements that grow sustainably and change real people&rsquo;s lives.
              </p>
              <div className="hero__actions">
                <Link className="btn btn--accent" href="/contact">
                  Start a brand diagnostic
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link className="btn btn--ghost" href="/services">
                  Explore capabilities
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 p-6 surface-stone">
              <p className="label" style={{ marginBottom: '12px' }}>
                Studio Ethos
              </p>
              <p className="text-base font-medium text-[var(--ink)] leading-snug mb-5">
                Message, audience, and purpose—designed to build recognition and trust.
              </p>
              <div className="space-y-2.5 pt-4 border-t border-[var(--rule)] font-mono text-[11px] uppercase tracking-[0.07em]">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted)]">Founder</span>
                  <a
                    href={FOUNDER.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink)]"
                  >
                    {FOUNDER.name} <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted)]">Instagram</span>
                  <a
                    href={FOUNDER.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ink)]"
                  >
                    {FOUNDER.instagramHandle} <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted)]">Direct</span>
                  <EmailLink className="text-[var(--accent)]" label="Email via Gmail" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="band--tight band--seam" aria-labelledby="today">
        <div className="wrap">
          <p className="label" id="today">
            What Zyreon stands for
          </p>
          <div className="kpis">
            <div className="kpi">
              <span className="kpi__n">Brand + Growth</span>
              <span className="kpi__l">Message, audience &amp; purpose aligned</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">Built to Stand Out</span>
              <span className="kpi__l">Creative designed for recognition &amp; trust</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">One System</span>
              <span className="kpi__l">Story, content &amp; pipeline connected</span>
            </div>
            <div className="kpi">
              <span className="kpi__n">Founder-Led</span>
              <span className="kpi__l">Direct partnership with {FOUNDER.name}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--ink" aria-labelledby="conviction">
        <div className="wrap">
          <div className="split">
            <div>
              <p className="label">Our conviction</p>
              <h2 id="conviction">
                Great marketing leaves people{' '}
                <span className="serif-em" style={{ color: 'var(--marker)' }}>
                  better
                </span>{' '}
                than it found them.
              </h2>
            </div>
            <div>
              <p className="lead" style={{ marginBottom: '18px' }}>
                Most marketing chases loud clicks and forgets the human being on the other side of the screen. When your product or service genuinely improves lives, growth is not persuasion theater—it is clarity in action.
              </p>
              <div className="flex flex-wrap gap-2 mb-6" aria-hidden="true">
                {['Empty Hooks', 'Siloed Funnels', 'Generic Copy'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] uppercase tracking-[0.07em] px-3 py-1 rounded-full border border-white/20 text-white/60"
                  >
                    {tag}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.07em] px-3 py-1 rounded-full border border-dashed border-[#FFE566] text-[#FFE566]">
                  Purpose + Growth <ArrowRight size={12} />
                </span>
              </div>
              <Link className="link-arrow" href="/about">
                Read our story &amp; meet {FOUNDER.name}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--stone" aria-labelledby="capabilities">
        <div className="wrap">
          <p className="label">Capabilities &amp; Trajectory</p>
          <h2 id="capabilities">Three pillars. One compounding engine.</h2>
          <p className="lead" style={{ marginTop: '14px' }}>
            We unite positioning, creative storytelling, and conversion architecture so attention turns into lasting recognition and pipeline.
          </p>

          <div className="layers">
            {AGENCY_PILLARS.map((pillar) => (
              <article className="layer" key={pillar.num}>
                <div className="layer__num">{pillar.num}</div>
                <div className="layer__body">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.summary}</p>
                  <ul className="layer__tags">
                    {pillar.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Link className="link-arrow" href={`/services#${pillar.id}`}>
                    Explore <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <GrowthGraphs />
        </div>
      </section>

      <section className="band" aria-labelledby="method">
        <div className="wrap">
          <p className="label">How we work</p>
          <h2 id="method">Four steps from clarity to momentum.</h2>
          <p className="lead" style={{ marginTop: '14px' }}>
            No bloated retainers or ninety-day decks. We sharpen the story and start shipping fast.
          </p>
          <div className="steps" style={{ marginBottom: '64px' }}>
            {AGENCY_METHOD.map((step) => (
              <div className="step" key={step.num}>
                <span className="step__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-12 border-t border-[var(--rule)]">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-2">
              <div>
                <p className="label" style={{ marginBottom: '10px' }}>
                  Selected work
                </p>
                <h2>Built to stand out. Designed for trust.</h2>
              </div>
              <div className="flex flex-wrap gap-6 items-center">
                <Link className="link-arrow" href="/case-studies">
                  All work <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <Link className="link-arrow" href="/insights">
                  Journal <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="cards">
              {TRANSFORMATIONS.map((item) => (
                <article className="card" key={item.id}>
                  <div className="card__tag">{item.pillar}</div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="card__foot pt-4 border-t border-[var(--rule)] flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                      {item.focus}
                    </span>
                    <Link href="/case-studies" className="link-arrow">
                      Details <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band band--stone">
        <div className="wrap">
          <div className="split">
            <div>
              <p className="label">Work with {FOUNDER.name}</p>
              <h2>
                Ready to build a brand people <span className="serif-em">actually</span> trust?
              </h2>
            </div>
            <div>
              <p>
                Take our three-minute Brand &amp; Growth Diagnostic, connect on Instagram{' '}
                <a
                  href={FOUNDER.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium"
                >
                  {FOUNDER.instagramHandle}
                </a>
                , or email <EmailLink className="font-medium" /> directly in Gmail.
              </p>
              <div className="hero__actions" style={{ marginTop: '24px' }}>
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
                <a
                  className="btn btn--ghost"
                  href={FOUNDER.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon size={15} />
                  {FOUNDER.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
