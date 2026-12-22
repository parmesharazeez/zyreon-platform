import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { FOUNDER } from '@/data/zyreon';
import EmailLink from '@/components/ui/EmailLink';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Link href="/" className="nav__mark" aria-label="Zyreon home">
              <span className="nav__dot" aria-hidden="true" />
              <Image
                src="/assets/zyreon-wordmark.png"
                alt="zyreon"
                width={108}
                height={22}
                className="h-[20px] w-auto select-none"
              />
            </Link>
            <p className="small muted" style={{ marginTop: '14px', maxWidth: '36ch' }}>
              Brand marketing &amp; growth agency. Strategy meets creativity to connect message, audience, and purpose—designed to build recognition, trust, and real transformation.
            </p>
            <p className="small" style={{ marginTop: '16px' }}>
              <EmailLink />
            </p>
          </div>

          <div>
            <h4>Agency</h4>
            <ul>
              <li><Link href="/services#brand">Brand &amp; Narrative</Link></li>
              <li><Link href="/services#media">Creative &amp; Attention</Link></li>
              <li><Link href="/services#growth">Pipeline &amp; Conversion</Link></li>
              <li><Link href="/case-studies">Selected Work</Link></li>
            </ul>
          </div>

          <div>
            <h4>Connect</h4>
            <ul>
              <li><Link href="/about">About &amp; {FOUNDER.name}</Link></li>
              <li><Link href="/insights">Journal</Link></li>
              <li><Link href="/contact">Brand Diagnostic</Link></li>
              <li>
                <a
                  href={FOUNDER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={FOUNDER.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1"
                >
                  Instagram ({FOUNDER.instagramHandle}) <ArrowUpRight size={13} />
                </a>
              </li>
              <li><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></li>
              <li><a href="/llms.txt">llms.txt</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__base">
          <span>&copy; {new Date().getFullYear()} Zyreon</span>
          <span>Brand Marketing &amp; Growth Agency</span>
        </div>
      </div>
    </footer>
  );
}
