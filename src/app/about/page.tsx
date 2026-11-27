import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDER } from '@/data/zyreon';
import EmailLink from '@/components/ui/EmailLink';
import { InstagramIcon } from '@/components/ui/SocialIcons';

export const metadata = {
  title: 'About Zyreon — Brand Marketing & Growth Agency',
  description:
    'Founded by Parmeshar. Zyreon is a brand marketing and growth agency built to transform lives through honest narrative, creative craft, and compounding growth systems.',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="label">About Zyreon</p>
          <h1>
            Marketing that <span className="hl">transforms</span> lives, not just dashboards.
          </h1>
          <p className="lead">
            Founded by {FOUNDER.name}, Zyreon is a marketing and growth agency built on one conviction: when strategy meets creativity in service of real people, growth follows naturally.
          </p>
        </div>
      </section>

      <section className="band band--tight band--seam">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Why we built Zyreon</h2>
            </div>
            <div>
              <p>
                Too many agencies treat growth like a numbers trick—chasing short-term clicks with generic templates while ignoring the human beings on the other side of the screen.
              </p>
              <p>
                Zyreon exists to do the opposite. We partner closely with founders and purpose-driven teams to articulate what truly matters about their work, craft creative that earns genuine recognition, and engineer growth loops that compound trust.
              </p>
              <p>
                Every campaign, page, and message starts with one question: how does this genuinely improve the life of the person encountering it?
              </p>
            </div>
          </div>

          <dl className="about-facts">
            <div className="fact">
              <dt>Founder</dt>
              <dd>
                <a
                  href={FOUNDER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1"
                >
                  {FOUNDER.name} on LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </dd>
            </div>
            <div className="fact">
              <dt>Instagram</dt>
              <dd>
                <a
                  href={FOUNDER.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5"
                >
                  <InstagramIcon size={14} />
                  {FOUNDER.instagramHandle}
                </a>
              </dd>
            </div>
            <div className="fact">
              <dt>Direct Email</dt>
              <dd>
                <EmailLink />
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>What we believe</h2>
            </div>
            <div>
              <p>
                <strong>Message, audience, and purpose come first.</strong> Before scaling spend or channels, your story has to ring unmistakably true to the people you serve.
              </p>
              <p>
                <strong>Strategy meets creativity.</strong> Sharp thinking gives direction; bold creative gives emotion and memorability. Neither works without the other.
              </p>
              <p>
                <strong>Trust is the real moat.</strong> Attention can be rented for a week. Recognition and trust compound for years.
              </p>
              <p>
                <strong>Human impact over hype.</strong> We care deeply about transforming lives—helping builders grow sustainable work and helping customers discover things that genuinely serve them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--stone">
        <div className="wrap">
          <div className="split">
            <div>
              <h2>Connect with {FOUNDER.name}</h2>
            </div>
            <div>
              <p>
                Have an ambitious brand, a product that changes lives, or a story that deserves to be heard more clearly? Reach out on LinkedIn, Instagram{' '}
                <a href={FOUNDER.instagram} target="_blank" rel="noopener noreferrer">
                  {FOUNDER.instagramHandle}
                </a>
                , or via <EmailLink />.
              </p>
              <div className="hero__actions" style={{ marginTop: '22px' }}>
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
