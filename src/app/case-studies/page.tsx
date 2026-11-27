import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { TRANSFORMATIONS } from '@/data/zyreon';

export const metadata = {
  title: 'Selected Work — Brand & Growth Transformations | Zyreon',
  description:
    'How Zyreon connects brand narrative, creative storytelling, and conversion systems to drive meaningful growth.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">Selected Work</p>
          <h1>
            Built to stand out. <span className="serif-em">Designed</span> for trust.
          </h1>
          <p className="lead">
            A closer look at how Zyreon approaches brand repositioning, founder-led content engines, and conversion pipelines.
          </p>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          {TRANSFORMATIONS.map((item) => (
            <article className="case-full" key={item.id}>
              <div className="case-full__head">
                <div>
                  <p className="label" style={{ marginBottom: '12px' }}>
                    {item.kicker}
                  </p>
                  <h2>{item.title}</h2>
                </div>
                <div className="case-full__meta p-4 surface-stone">
                  <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--accent)]">
                    {item.pillar} &middot; {item.focus}
                  </span>
                  <p className="small muted m-0">{item.summary}</p>
                </div>
              </div>

              <div className="case-full__body">
                <div>
                  <h4>The challenge</h4>
                  <p>{item.challenge}</p>
                  <h4 style={{ marginTop: '24px' }}>Strategy &amp; creative</h4>
                  <ul>
                    {item.approach.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4>Human &amp; growth impact</h4>
                  <ul>
                    {item.impact.map((outcome) => (
                      <li key={outcome}>{outcome}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band band--stone">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Want the same clarity for your brand?</h2>
            </div>
            <div>
              <p>
                Tell us who you help and where momentum currently stalls. We&rsquo;ll reply with a clear diagnostic and first 30-day plan.
              </p>
              <div className="hero__actions" style={{ marginTop: '22px' }}>
                <Link className="btn btn--accent" href="/contact">
                  Start brand diagnostic
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link className="btn btn--ghost" href="/services">
                  View capabilities
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
